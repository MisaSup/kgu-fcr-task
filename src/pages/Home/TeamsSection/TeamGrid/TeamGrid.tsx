import { useEffect, useState } from 'react';
import type { FC } from 'react';
import * as z from "zod";
import TeamChip from '../TeamChip/TeamChip.js';
import Spinner from '../../../../shared/lib/components/Spinner/Spinner.js';

const TeamsChampionshipsSchema = z.object({
  points_current: z.number(),
  position_current: z.number(),
  team_name: z.string(),
}).array();

export type TeamsChampionshipItem = z.infer<typeof TeamsChampionshipsSchema>[number];

export const requestTeamGridData = async (): Promise<TeamsChampionshipItem[]> => {
  const rawData = await fetch(
    "https://api.openf1.org/v1/championship_teams?session_key=latest",
  );
  const data: unknown = await rawData.json();

  return TeamsChampionshipsSchema.parse(data);
};

type TeamsGridState =
  | { status: 'loading' }
  | { status: 'success'; teams: TeamsChampionshipItem[] }
  | { status: 'error'; message: string };

const TeamsGrid: FC = () => {
  const [state, setState] = useState<TeamsGridState>({ status: 'loading' });

  useEffect(() => {
    let isCancelled = false;

    const loadTeams = async (): Promise<void> => {
      try {
        const teams = await requestTeamGridData();

        if (!isCancelled) {
          setState({ status: 'success', teams });
        }
      } catch (error) {
        if (isCancelled) {
          return;
        }

        const message = error instanceof z.ZodError
          ? z.prettifyError(error)
          : String(error);

        setState({ status: 'error', message });
      }
    };

    void loadTeams();

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <div className="team-grid" role="list">
      {state.status === 'loading' && <Spinner />}

      {state.status === 'error' && (
        <div className="error-state" role="alert">
          <span className="error-state__icon">!</span>
          <h2 className="error-state__title">Error!</h2>
          <p className="error-state__message">{state.message}</p>
        </div>
      )}

      {state.status === 'success' && state.teams.map((team, index) => (
        <TeamChip
          key={`${team.team_name}-${team.position_current}-${index}`}
          {...team}
        />
      ))}
    </div>
  );
};

export default TeamsGrid;
