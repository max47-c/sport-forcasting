import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { MatchesService } from './matches.service';
interface Match {
  id: number;
  homeTeam: string;
  awayTeam: string;
  date: Date;
  status: string;
  homeScore?: number;
  awayScore?: number;
}
@Controller('matches')
export class MatchesController {
  constructor(private readonly matchesService: MatchesService) {}
  @Get()
  findAll(): Match[] {
    return this.matchesService.findAll();
  }
```
  @Get('upcoming')
  findUpcoming(): MatchDto[] {
    return this.matchesService.findUpcoming();
  }
  @Get(':id')
  findOne(@Param('id') id: string): MatchDto {
    return this.matchesService.findOne(+id);
  }
```
  @Post()
  create(@Body() matchData: Partial<Match>): Match {
    return this.matchesService.create(matchData);
  }
}
