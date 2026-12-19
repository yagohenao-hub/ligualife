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
import styles from '@/styles/StudentTopics.module.css'
import { StudentAppShell } from '@/components/student/StudentAppShell'
import { getTierVisual } from '@/components/student/TopicStudyModals'
import { Badge, Button, EmptyState, Skeleton, Tabs, Tile } from '@/components/ui'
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
        <title>Temario y Práctica — LinguaLife</title>
        <meta
          name="description"
          content="Repasa todos tus temas completados con Ficha de Resumen, Repaso mental, Trivia y Short Reading."
        />
      </Head>

      <div className={styles.stack}>
        <header className={styles.pageHeader}>
          <div>
            <h1 className={styles.pageTitle}>Temario y Práctica</h1>
            <div className={styles.contextMeta}>
              <Badge variant="guide">
                {sortedCompleted.length} de {courseTotal} temas vistos
              </Badge>
              <span className={styles.metaDot} aria-hidden="true">·</span>
              <span>{masteredCount} en Diamond o Platinum</span>
            </div>
          </div>
        </header>

        <Tile as="section" aria-label="Lista de temas completados">
          {/* Banner compacto de niveles de maestría */}
          <div className={styles.tierStrip} aria-label="Niveles de maestría">
            <div className={styles.tierChip}>
              <Badge variant="warn" icon={<Award size={13} strokeWidth={2.1} />}>Bronze</Badge>
              <span className={styles.tierDesc}>5+</span>
            </div>
            <div className={styles.tierChip}>
              <Badge variant="neutral" icon={<Shield size={13} strokeWidth={2.1} />}>Silver</Badge>
              <span className={styles.tierDesc}>10+</span>
            </div>
            <div className={styles.tierChip}>
              <Badge variant="warn" icon={<Trophy size={13} strokeWidth={2.1} />}>Gold</Badge>
              <span className={styles.tierDesc}>15+</span>
            </div>
            <div className={styles.tierChip}>
              <Badge variant="guide" icon={<Gem size={13} strokeWidth={2.1} />}>Diamond</Badge>
              <span className={styles.tierDesc}>20+</span>
            </div>
            <div className={styles.tierChip}>
              <Badge variant="ok" icon={<Crown size={13} strokeWidth={2.1} />}>Platinum</Badge>
              <span className={styles.tierDesc}>25+</span>
            </div>
          </div>

          {/* Buscador + Filtros */}
          <div className={styles.filterBar}>
            <div className={styles.searchWrap}>
              <Search size={16} strokeWidth={2.1} className={styles.searchIcon} />
              <input
                type="search"
                className={styles.searchInput}
                placeholder="Buscar tema o número..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setTopicPage(1)
                }}
                aria-label="Buscar tema"
              />
            </div>

            <Tabs<TopicFilter>
              ariaLabel="Filtrar temas por nivel"
              value={filterMode}
              onChange={(val) => {
                setFilterMode(val)
                setTopicPage(1)
              }}
              items={[
                { value: 'all', label: 'Todos', count: sortedCompleted.length },
                { value: 'pending', label: 'En progreso', count: sortedCompleted.length - masteredCount },
                { value: 'mastered', label: 'Diamond+', count: masteredCount },
              ]}
            />
          </div>

          {/* Paginación */}
          {filteredTopics.length > TOPICS_PER_PAGE && (
            <div className={styles.paginationRow}>
              <div className={styles.paginationGroup}>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={showAllTopics || currentPage <= 1}
                  onClick={() => setTopicPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft size={15} strokeWidth={2.1} />
                  <span>Anterior</span>
                </Button>

                <select
                  className={styles.pageSelect}
                  value={currentPage}
                  disabled={showAllTopics}
                  onChange={(e) => setTopicPage(Number(e.target.value))}
                  aria-label="Cambiar número de página"
                >
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                    <option key={num} value={num}>
                      Pág. {num} / {totalPages}
                    </option>
                  ))}
                </select>

                <Button
                  variant="ghost"
                  size="sm"
                  disabled={showAllTopics || currentPage >= totalPages}
                  onClick={() => setTopicPage((p) => Math.min(totalPages, p + 1))}
                >
                  <span>Siguiente</span>
                  <ChevronRight size={15} strokeWidth={2.1} />
                </Button>
              </div>

              <Button
                variant="soft"
                size="sm"
                onClick={() => setShowAllTopics((prev) => !prev)}
              >
                {showAllTopics
                  ? `Ver ${TOPICS_PER_PAGE} por página`
                  : `Mostrar todo (${filteredTopics.length})`}
              </Button>
            </div>
          )}

          {loading && (
            <div className={styles.topicsList}>
              <Skeleton height={68} radius="md" />
              <Skeleton height={68} radius="md" />
              <Skeleton height={68} radius="md" />
            </div>
          )}

          {!loading && sortedCompleted.length === 0 && (
            <EmptyState
              icon={<BookOpen size={24} strokeWidth={2.1} />}
              title="Aún no has completado tu primer tema"
              description="Al terminar tu primera clase 1-a-1, aquí aparecerán tu ficha de resumen, repaso, trivia y lectura."
            />
          )}

          {!loading && sortedCompleted.length > 0 && filteredTopics.length === 0 && (
            <EmptyState
              icon={<Search size={24} strokeWidth={2.1} />}
              title="Sin coincidencias"
              description="Prueba con otro término de búsqueda o cambia el filtro de nivel."
            />
          )}

          {!loading && displayedTopics.length > 0 && (
            <div className={styles.topicsList}>
              {displayedTopics.map((s) => {
                const order = s.topicOrder ?? 0
                const currentTier = masteryMap[order]?.tier ?? 0
                const tierCfg = getTierVisual(currentTier)
                const cleanTitle = getCleanTopicTitle(s)

                return (
                  <div key={s.id} className={styles.topicRow}>
                    <div className={styles.topicInfo}>
                      <span className={styles.topicNum}>
                        {s.topicOrder ? String(s.topicOrder).padStart(2, '0') : '–'}
                      </span>
                      <span className={styles.topicName}>
                        {s.topicOrder
                          ? getFriendlyTopicName(s.topicOrder, s.topicName)
                          : s.topicName ?? 'Clase completada'}
                      </span>
                      <Badge variant="neutral" icon={tierCfg.icon}>
                        {tierCfg.name}
                      </Badge>
                    </div>

                    <div className={styles.topicActions}>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openTopicModal(s, true, 'resumen')}
                      >
                        <BookOpen size={15} strokeWidth={2.1} />
                        <span>Resumen</span>
                      </Button>

                      <Button
                        variant="soft"
                        size="sm"
                        onClick={() => openPractice(s)}
                      >
                        <Zap size={15} strokeWidth={2.1} />
                        <span>Repaso</span>
                      </Button>

                      <Button
                        variant="soft"
                        size="sm"
                        onClick={() => openTrivia(order || 1, cleanTitle)}
                      >
                        <Flame size={15} strokeWidth={2.1} />
                        <span>Trivia</span>
                      </Button>

                      <Button
                        variant="soft"
                        size="sm"
                        onClick={() => openShortReading(order || 1, cleanTitle)}
                      >
                        <Volume2 size={15} strokeWidth={2.1} />
                        <span>Lectura</span>
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </Tile>
      </div>
    </StudentAppShell>
  )
}
