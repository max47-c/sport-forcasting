export class MatchDto {
  id: number;
  homeTeam: string;
  awayTeam: string;
  date: Date;
  status: string;
  homeScore?: number;
  awayScore?: number;
}
