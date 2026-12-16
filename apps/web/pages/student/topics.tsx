import React, { useMemo, useState } from 'react'
import Head from 'next/head'
import {
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Crown,
  Flame,
  Gem,
  Search,
  Shield,
  Trophy,
  Volume2,
  Zap,
} from 'lucide-react'
import styles from '@/styles/StudentDashboard.module.css'
import { StudentAppShell } from '@/components/student/StudentAppShell'
import { getTierVisual } from '@/components/student/TopicStudyModals'
import { useStudentPortal } from '@/context/StudentPortalContext'
import { getFriendlyTopicName } from '@/lib/friendly-topics'
import { getCleanTopicTitle } from '@/lib/student-portal-helpers'

type TopicFilter = 'all' | 'pending' | 'mastered'

const TOPICS_PER_PAGE = 10

export default function StudentTopicsPage() {
  const {
    completed,
    courseTotal,
    masteryMap,
    loading,
    openTopicModal,
    openPractice,
    openTrivia,
    openShortReading,
  } = useStudentPortal()

  const [searchQuery, setSearchQuery] = useState('')
  const [filterMode, setFilterMode] = useState<TopicFilter>('all')
  const [topicPage, setTopicPage] = useState(1)
  const [showAllTopics, setShowAllTopics] = useState(false)

  const sortedCompleted = useMemo(
    () => [...completed].sort((a, b) => (a.topicOrder ?? 0) - (b.topicOrder ?? 0)),
    [completed]
  )

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return sortedCompleted.filter((s) => {
      const order = s.topicOrder ?? 0
      const tier = masteryMap[order]?.tier ?? 0

      if (filterMode === 'mastered' && tier < 4) return false
      if (filterMode === 'pending' && tier >= 4) return false

      if (!q) return true
      const friendly = s.topicOrder ? getFriendlyTopicName(s.topicOrder, s.topicName) : s.topicName || ''
      const rawName = s.topicName || ''
      return (
        friendly.toLowerCase().includes(q) ||
        rawName.toLowerCase().includes(q) ||
        String(order).includes(q)
      )
    })
  }, [sortedCompleted, masteryMap, filterMode, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filteredTopics.length / TOPICS_PER_PAGE))
  const currentPage = Math.min(topicPage, totalPages)
  const displayedTopics = showAllTopics
    ? filteredTopics
    : filteredTopics.slice((currentPage - 1) * TOPICS_PER_PAGE, currentPage * TOPICS_PER_PAGE)

  const masteredCount = useMemo(
    () => sortedCompleted.filter((s) => (masteryMap[s.topicOrder ?? 0]?.tier ?? 0) >= 4).length,
    [sortedCompleted, masteryMap]
  )

  return (
    <StudentAppShell activeNav="topics">
      <Head>
        <title>Temario &amp; Práctica — LinguaLife</title>
        <meta name="description" content="Repasa todos tus temas completados con Ficha de Resumen, Repaso mental, Trivia Infinita y Short Reading." />
      </Head>

      <header className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Temario &amp; Práctica</h1>
          <div className={styles.contextMetaLine}>
            <span className={styles.metaPillStrong}>
              {sortedCompleted.length} de {courseTotal} temas vistos
            </span>
            <span className={styles.metaDot}>•</span>
            <span>{masteredCount} en Diamond o Platinum</span>
          </div>
        </div>
      </header>

      <section className={styles.topicsCard}>
        {/* Banner compacto de Tiers */}
        <div className={styles.tierStatusBanner} style={{ marginTop: 0 }}>
          <div className={styles.tierStatusItem}>
            <span className={styles.tierStatusBadge} style={{ color: '#ea580c' }}>
              <Award size={13} color="#ea580c" /> Bronze
            </span>
            <span className={styles.tierStatusDesc}>Racha 5+</span>
          </div>
          <div className={styles.tierStatusItem}>
            <span className={styles.tierStatusBadge} style={{ color: '#94a3b8' }}>
              <Shield size={13} color="#94a3b8" /> Silver
            </span>
            <span className={styles.tierStatusDesc}>Racha 10+</span>
          </div>
          <div className={styles.tierStatusItem}>
            <span className={styles.tierStatusBadge} style={{ color: '#f59e0b' }}>
              <Trophy size={13} color="#f59e0b" /> Gold
            </span>
            <span className={styles.tierStatusDesc}>Racha 15+</span>
          </div>
          <div className={styles.tierStatusItem}>
            <span className={styles.tierStatusBadge} style={{ color: '#38bdf8' }}>
              <Gem size={13} color="#38bdf8" /> Diamond
            </span>
            <span className={styles.tierStatusDesc}>Racha 20+</span>
          </div>
          <div className={styles.tierStatusItem}>
            <span className={styles.tierStatusBadge} style={{ color: '#10b981' }}>
              <Crown size={13} color="#10b981" /> Platinum
            </span>
            <span className={styles.tierStatusDesc}>Racha 25+</span>
          </div>
        </div>

        {/* Buscador + Chips de filtro */}
        <div className={styles.topicsFilterBar}>
          <div className={styles.topicsSearchWrap}>
            <Search size={15} className={styles.topicsSearchIcon} />
            <input
              type="text"
              className={styles.topicsSearchInput}
              placeholder="Buscar tema o número..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setTopicPage(1)
              }}
              aria-label="Buscar tema"
            />
          </div>

          <div className={styles.filterChipsRow}>
            <button
              type="button"
              className={`${styles.filterChip} ${filterMode === 'all' ? styles.filterChipActive : ''}`}
              onClick={() => {
                setFilterMode('all')
                setTopicPage(1)
              }}
            >
              Todos ({sortedCompleted.length})
            </button>
            <button
              type="button"
              className={`${styles.filterChip} ${filterMode === 'pending' ? styles.filterChipActive : ''}`}
              onClick={() => {
                setFilterMode('pending')
                setTopicPage(1)
              }}
            >
              En progreso ({sortedCompleted.length - masteredCount})
            </button>
            <button
              type="button"
              className={`${styles.filterChip} ${filterMode === 'mastered' ? styles.filterChipActive : ''}`}
              onClick={() => {
                setFilterMode('mastered')
                setTopicPage(1)
              }}
            >
              Diamond+ ({masteredCount})
            </button>
          </div>
        </div>

        {/* Paginación */}
        {filteredTopics.length > TOPICS_PER_PAGE && (
          <div className={styles.paginationControls} style={{ marginBottom: '1rem' }}>
            <button
              type="button"
              className={styles.pageBtn}
              disabled={showAllTopics || currentPage <= 1}
              onClick={() => setTopicPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft size={14} />
              <span>Anterior</span>
            </button>

            <div className={styles.pageSelectWrap}>
              <span>Pág.</span>
              <select
                className={styles.pageSelect}
                value={currentPage}
                disabled={showAllTopics}
                onChange={(e) => setTopicPage(Number(e.target.value))}
                aria-label="Cambiar número de página"
              >
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <option key={num} value={num}>
                    {num} de {totalPages}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className={styles.pageBtn}
              disabled={showAllTopics || currentPage >= totalPages}
              onClick={() => setTopicPage((p) => Math.min(totalPages, p + 1))}
            >
              <span>Siguiente</span>
              <ChevronRight size={14} />
            </button>

            <button
              type="button"
              className={styles.toggleAllBtn}
              onClick={() => setShowAllTopics((prev) => !prev)}
            >
              {showAllTopics ? `Ver ${TOPICS_PER_PAGE} por página` : `Mostrar todo (${filteredTopics.length})`}
            </button>
          </div>
        )}

        {loading && <div className="spinner" />}

        {!loading && sortedCompleted.length === 0 && (
          <p className={styles.empty}>
            Aún no has completado ningún tema. ¡Tu primera clase marcará el inicio de tu camino!
          </p>
        )}

        {!loading && sortedCompleted.length > 0 && filteredTopics.length === 0 && (
          <p className={styles.empty}>No se encontraron temas que coincidan con tu búsqueda o filtro.</p>
        )}

        <div className={styles.topicsList}>
          {displayedTopics.map((s) => {
            const order = s.topicOrder ?? 0
            const currentTier = masteryMap[order]?.tier ?? 0
            const tierCfg = getTierVisual(currentTier)
            const cleanTitle = getCleanTopicTitle(s)

            return (
              <div
                key={s.id}
                className={`${styles.topicRowCapsule} ${tierCfg.class}`}
                style={{ borderColor: tierCfg.color }}
              >
                <div className={styles.topicRowInfo}>
                  <span className={styles.tierBadge}>{tierCfg.icon}</span>
                  <span
                    className={styles.topicNum}
                    style={{ borderColor: `${tierCfg.color}77`, color: tierCfg.color }}
                  >
                    {s.topicOrder ? String(s.topicOrder).padStart(2, '0') : '–'}
                  </span>
                  <span className={styles.topicName}>
                    {s.topicOrder ? getFriendlyTopicName(s.topicOrder, s.topicName) : s.topicName ?? 'Clase completada'}
                  </span>
                </div>

                <div className={styles.topicRowActions}>
                  <button
                    type="button"
                    className={`${styles.topicActionBtn} ${styles.btnResumen}`}
                    onClick={() => openTopicModal(s, true, 'resumen')}
                    title="Ver diapositiva y resumen del concepto esencial"
                  >
                    <BookOpen size={14} />
                    <span>Resumen</span>
                  </button>

                  <button
                    type="button"
                    className={`${styles.topicActionBtn} ${styles.btnAi}`}
                    onClick={() => openPractice(s)}
                    title="Sesión de repaso mental con 15 ejercicios"
                  >
                    <Zap size={14} />
                    <span>Repaso</span>
                  </button>

                  <button
                    type="button"
                    className={`${styles.topicActionBtn} ${styles.btnTrivia}`}
                    onClick={() => openTrivia(order || 1, cleanTitle)}
                    title="Entrenar con la Trivia Infinita de este tema"
                  >
                    <Flame size={14} color="#fde047" />
                    <span>Trivia</span>
                  </button>

                  <button
                    type="button"
                    className={`${styles.topicActionBtn} ${styles.btnReading}`}
                    onClick={() => openShortReading(order || 1, cleanTitle)}
                    title="Escuchar y leer micro-lectura pedagógica con audio"
                  >
                    <Volume2 size={14} />
                    <span>Short Reading</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </StudentAppShell>
  )
}
