import { useState, useMemo } from 'react';
import { useHeroes } from '../hooks/useHeroes';
import { LoadingState, ErrorState } from '../components/StateComponents';

type SortBy = 'level' | 'hp' | 'classe';

function LeaderboardPage() {
  const { heroes, loading, error, refetch } = useHeroes();
  const [sortBy, setSortBy] = useState<SortBy>('level');
  const [classFilter, setClassFilter] = useState<string>('Tous');
  const [search, setSearch] = useState('');

  const classes = useMemo(
    () => ['Tous', ...new Set(heroes.map(h => h.classe))],
    [heroes]
  );

  const displayedHeroes = useMemo(() => {
    return heroes
      .filter(h => classFilter === 'Tous' || h.classe === classFilter)
      .filter(h => h.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => {
        if (sortBy === 'level') return b.level - a.level;
        if (sortBy === 'hp')    return b.hp - a.hp;
        return a.classe.localeCompare(b.classe);
      });
  }, [heroes, sortBy, classFilter, search]);

  if (loading) return <LoadingState message="Chargement du classement..." />;
  if (error)   return <ErrorState  message={error} onRetry={refetch} />;

  return (
    <div className="page leaderboard-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">🏆 Classement</h2>
          <p className="page-subtitle">{displayedHeroes.length} héros affichés</p>
        </div>
      </div>

      <div className="leaderboard-controls">
        <input
          type="text"
          className="leaderboard-search"
          placeholder="🔍 Rechercher un héro..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="leaderboard-filter-group">
          <span className="leaderboard-label">Classe :</span>
          {classes.map(c => (
            <button
              key={c}
              className={`leaderboard-btn ${classFilter === c ? 'active' : ''}`}
              onClick={() => setClassFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="leaderboard-filter-group">
          <span className="leaderboard-label">Trier par :</span>
          <button
            className={`leaderboard-btn ${sortBy === 'level' ? 'active' : ''}`}
            onClick={() => setSortBy('level')}
          >
            Niveau ↓
          </button>
          <button
            className={`leaderboard-btn ${sortBy === 'hp' ? 'active' : ''}`}
            onClick={() => setSortBy('hp')}
          >
            HP ↓
          </button>
          <button
            className={`leaderboard-btn ${sortBy === 'classe' ? 'active' : ''}`}
            onClick={() => setSortBy('classe')}
          >
            Classe (A-Z)
          </button>
        </div>
      </div>

      {displayedHeroes.length === 0 ? (
        <p className="leaderboard-empty">Aucun héro ne correspond à ces critères.</p>
      ) : (
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rang</th>
              <th>Nom</th>
              <th>Classe</th>
              <th>Niveau</th>
              <th>PV</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {displayedHeroes.map((h, i) => (
              <tr key={h.id} className={`hero-row ${i === 0 ? 'first-place' : ''}`}>
                <td>{i === 0 ? '🏆' : i + 1}</td>
                <td>{h.name}</td>
                <td>{h.classe}</td>
                <td>{h.level}</td>
                <td>{h.hp}</td>
                <td>{h.isAlive ? '🟢 Vivant' : '💀 Mort'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default LeaderboardPage;
