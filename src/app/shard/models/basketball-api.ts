export interface BasketballApi {
  idTeam: string;
  strTeam: string;
  strLocation: string;
  intFormedYear: string;
}

export interface BasketballApiResponse {
  teams: BasketballApi[];
}
