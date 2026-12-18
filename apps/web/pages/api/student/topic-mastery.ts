import type { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from '@/lib/supabaseClient';

const TIER_NAMES: Record<number, string> = {
  1: 'Bronze',
  2: 'Silver',
  3: 'Gold',
  4: 'Diamond',
  5: 'Platinum'
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { studentId, topicOrder, streak, requestedTier } = req.body as {
    studentId?: string;
    topicOrder?: number;
    streak?: number;
    requestedTier?: number;
  };

  if (!studentId || topicOrder === undefined) {
    return res.status(400).json({ error: 'studentId y topicOrder son requeridos' });
  }

  try {
    const { data: student, error: fetchErr } = await supabase
      .from('students')
      .select('id, Notes')
      .eq('id', studentId)
      .single();

    if (fetchErr || !student) {
      return res.status(404).json({ error: 'Estudiante no encontrado' });
    }

    // Parsear o inicializar registro de maestría dentro de Notes
    let notes = student.Notes || '';
    let masteryMap: Record<number, { tier: number; tierName?: string; streak?: number; lastTrainedAt: string }> = {};

    const marker = '=== MASTERY_PROGRESS_JSON ===';
    let tailSections = '';
    if (notes.includes(marker)) {
      const after = notes.split(marker)[1] || '';
      const nextMarkerIdx = after.indexOf('\n=== ');
      const jsonRaw = (nextMarkerIdx >= 0 ? after.slice(0, nextMarkerIdx) : after).trim();
      tailSections = nextMarkerIdx >= 0 ? after.slice(nextMarkerIdx) : '';
      try {
        masteryMap = JSON.parse(jsonRaw);
      } catch (e) {
        masteryMap = {};
      }
    }

    const currentMastery = masteryMap[topicOrder] || { tier: 0, lastTrainedAt: '' };
    const now = new Date();

    // Check normalized student_topic_progress table too so we never downgrade a higher persisted tier
    const studentTopicKey = `${studentId}_${topicOrder}`;
    const { data: existingProgressList } = await supabase
      .from('student_topic_progress')
      .select('id, Notes, Status')
      .eq('Student + Topic', studentTopicKey);

    let persistedTier = currentMastery.tier || 0;
    let persistedStreak = currentMastery.streak || 0;
    const statusTierMap: Record<string, number> = { Bronze: 1, Silver: 2, Gold: 3, Diamond: 4, Platinum: 5 };
    if (existingProgressList && existingProgressList.length > 0) {
      for (const row of existingProgressList) {
        const stTier = statusTierMap[String(row.Status || '')] || 0;
        if (stTier > persistedTier) persistedTier = stTier;
        if (row.Notes) {
          try {
            const parsed = JSON.parse(row.Notes);
            if (typeof parsed.tier === 'number' && parsed.tier > persistedTier) persistedTier = parsed.tier;
            if (typeof parsed.streak === 'number' && parsed.streak > persistedStreak) persistedStreak = parsed.streak;
          } catch {}
        }
      }
    }

    // Determine target tier based on streak or explicitly requested tier
    let targetTier = persistedTier;
    if (requestedTier !== undefined) {
      targetTier = Math.max(persistedTier, requestedTier);
    } else if (streak !== undefined) {
      if (streak >= 25) targetTier = Math.max(targetTier, 5); // Platinum
      else if (streak >= 20) targetTier = Math.max(targetTier, 4); // Diamond
      else if (streak >= 15) targetTier = Math.max(targetTier, 3); // Gold
      else if (streak >= 10) targetTier = Math.max(targetTier, 2); // Silver
      else if (streak >= 5) targetTier = Math.max(targetTier, 1); // Bronze
    } else {
      // Solo promover a Rango 1 (Bronze) en el primer repaso; los rangos 2+ requieren racha
      if (persistedTier === 0) {
        targetTier = 1;
      } else {
        targetTier = persistedTier;
      }
    }

    const tierName = TIER_NAMES[targetTier] || 'Unranked';

    masteryMap[topicOrder] = {
      tier: targetTier,
      tierName,
      streak: Math.max(streak || 0, persistedStreak),
      lastTrainedAt: now.toISOString()
    };

    // 1. Dual-write to students.Notes preserving other marker sections
    const baseNotes = notes.includes(marker) ? notes.split(marker)[0].trim() : notes.trim();
    const updatedNotes = (baseNotes ? `${baseNotes}\n\n${marker}\n${JSON.stringify(masteryMap)}` : `${marker}\n${JSON.stringify(masteryMap)}`) + tailSections;
    await supabase.from('students').update({ Notes: updatedNotes }).eq('id', studentId);

    // 2. Dual-write to normalized public.student_topic_progress sin duplicados
    const progressPayload = {
      'Student + Topic': studentTopicKey,
      'Student': studentId,
      'Curriculum Topic': String(topicOrder),
      'Status': tierName,
      'Completed At': now.toISOString(),
      'Notes': JSON.stringify({
        tier: targetTier,
        tierName,
        streak: masteryMap[topicOrder].streak,
        lastTrainedAt: now.toISOString()
      })
    };

    if (existingProgressList && existingProgressList.length > 0) {
      await supabase
        .from('student_topic_progress')
        .update(progressPayload)
        .eq('id', existingProgressList[0].id);

      // Limpiar duplicados si hubiesen
      if (existingProgressList.length > 1) {
        const extraIds = existingProgressList.slice(1).map(r => r.id);
        await supabase
          .from('student_topic_progress')
          .delete()
          .in('id', extraIds);
      }
    } else {
      await supabase
        .from('student_topic_progress')
        .insert([progressPayload]);
    }

    return res.status(200).json({
      ok: true,
      newTier: targetTier,
      tierName,
      lastTrainedAt: now.toISOString(),
      masteryMap
    });
  } catch (err: any) {
    return res.status(500).json({ error: 'Error al actualizar maestría', detail: err.message });
  }
}

