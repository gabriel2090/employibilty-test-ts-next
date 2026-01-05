'use client';

import { useEffect, useMemo, useState } from 'react';
import { getCharacters } from '@/services/api';
import { Character } from '@/types/character';
import StatsCard from '@/components/StatsCard';
import FiltersPanel from '@/components/FiltersPanel';
import DashboardHeader from '@/components/DashboardHeader';

interface Stats {
  total: number;
  alive: number;
  dead: number;
  unknown: number;
}

export default function DashboardPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [filteredCharacters, setFilteredCharacters] = useState<Character[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [stats, setStats] = useState<Stats>({
    total: 0,
    alive: 0,
    dead: 0,
    unknown: 0
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        // Usamos el servicio centralizado
        const data = await getCharacters();
        // getCharacters ya maneja errores basicos pero si queremos mostrar error especifico:
        if (!data.results) {
          throw new Error("No data received");
        }

        setCharacters(data.results);
        setFilteredCharacters(data.results);
        calculateStats(data.results);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Error inesperado');
        }
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const calculateStats = (list: Character[]) => {
    const alive = list.filter(c => c.status === 'Alive').length;
    const dead = list.filter(c => c.status === 'Dead').length;
    const unknown = list.filter(c => c.status === 'unknown').length;

    setStats({
      total: list.length,
      alive,
      dead,
      unknown,
    });
  };

  useEffect(() => {
    let temp = [...characters];

    if (search) {
      temp = temp.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      temp = temp.filter(c => c.status === statusFilter);
    }

    setFilteredCharacters(temp);
  }, [search, statusFilter, characters]);

  const totalCharacters = useMemo(() => {
    return filteredCharacters.length;
  }, [filteredCharacters]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="spinner-border text-primary">Loading...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger m-4">
        <strong>Error:</strong> {error}
      </div>
    );
  }

  return (
    <div className="container-fluid p-4">
      <DashboardHeader title="Dashboard de Personajes" />

      {/* Estadísticas */}
      <div className="row mb-4">
        <div className="col-md-3">
          <StatsCard title="Total" value={stats.total} />
        </div>
        <div className="col-md-3">
          <StatsCard title="Alive" value={stats.alive} variant="success" />
        </div>
        <div className="col-md-3">
          <StatsCard title="Dead" value={stats.dead} variant="danger" />
        </div>
        <div className="col-md-3">
          <StatsCard title="Unknown" value={stats.unknown} variant="warning" />
        </div>
      </div>

      {/* Filtros */}
      <FiltersPanel
        search={search}
        status={statusFilter}
        onSearchChange={setSearch}
        onStatusChange={setStatusFilter}
      />

      <div className="mb-3">
        <span className="text-muted">Total visibles: {totalCharacters}</span>
      </div>

      {/* Lista */}
      <div className="row">
        {filteredCharacters.map(character => (
          <div key={character.id} className="col-md-3 mb-4">
            <div className="card h-100 shadow-sm">
              <img
                src={character.image}
                alt={character.name}
                className="card-img-top"
              />
              <div className="card-body">
                <h5 className="card-title">{character.name}</h5>
                <p className="card-text">
                  <span
                    className={`badge ${character.status === 'Alive'
                        ? 'bg-success'
                        : character.status === 'Dead'
                          ? 'bg-danger'
                          : 'bg-secondary'
                      }`}
                  >
                    {character.status}
                  </span>
                </p>
                <p className="text-sm text-gray-500">
                  Especie: {character.species}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCharacters.length === 0 && (
        <div className="alert alert-info mt-4">
          No se encontraron resultados.
        </div>
      )}
    </div>
  );
}
