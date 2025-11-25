import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMatchDto } from './dto/create-match.dto';
import { MatchDto } from './dto/match.dto';

@Injectable()
export class MatchesService {
  private matches: MatchDto[] = [
    {
      id: 1,
      homeTeam: 'PSG',
      awayTeam: 'Marseille',
      date: new Date('2025-11-05T20:00:00'),
      status: 'SCHEDULED',
    },
    {
      id: 2,
      homeTeam: 'Lyon',
      awayTeam: 'Monaco',
      date: new Date('2025-11-06T17:00:00'),
      status: 'SCHEDULED',
    },
    {
      id: 3,
      homeTeam: 'Real Madrid',
      awayTeam: 'Barcelona',
      date: new Date('2025-10-28T21:00:00'),
      status: 'FINISHED',
      homeScore: 2,
      awayScore: 1,
    },
  ];

  findAll(): MatchDto[] {
    return this.matches;
  }
  findOne(id: number): MatchDto {
    const match = this.matches.find((m) => m.id === id);
    if (!match) {
      throw new NotFoundException(`Match with ID ${id} not found`);
    }
    return match;
  }
  findUpcoming(): MatchDto[] {
    const now = new Date();

    return this.matches
      .filter((match) => match.date > now)
      .sort((a, b) => a.date.getTime() - b.date.getTime());
  }
  create(matchData: CreateMatchDto): MatchDto {
    const newMatch: MatchDto = {
      id: this.matches.length + 1,
      homeTeam: matchData.homeTeam || '',
      awayTeam: matchData.awayTeam || '',
      date: matchData.date || new Date(),
      status: matchData.status ?? 'SCHEDULED',
    };
    this.matches.push(newMatch);
    return newMatch;
  }
}
