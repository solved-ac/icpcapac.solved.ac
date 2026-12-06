import { Yokohama as Yokohama2026 } from "../../2026/yokohama/region";
import { INSTITUTION_REGION_MAP } from "../../institutions/institution";
import { type Regional, RegionalStatus } from "../../types";
import {
  countTeams,
  countUniversities,
  type RegionScoreArgs,
  regionScore,
} from "../regionScore";
import prelimsStandings from "./Japan2027OnlineFirstRoundStandings.json";
import regionalStandings from "./Yokohama2027Standings.json";

// TODO replace `regionalStandings` with the official standings once
// icpc.global publishes them:
//   node scripts/icpc_global_fetch.mjs standings Yokohama-2027 <this file>
// Until then it is read off the Yes/No session of the contest broadcast,
// https://www.youtube.com/watch?v=IgQYtLc1asE, on 2026-12-06. The ranks are
// as revealed; team ids are the live site's, not icpc.global's, and the
// winner's solved count and time are as last seen before the reveal ended.
//
// `Yokohama2027DomesticTeams.json` and `Yokohama2027ForeignTeams.json` are
// the team lists announced before the contest, kept as a record.

const JAPAN_REGION_SCORE: RegionScoreArgs = {
  univs: countUniversities(regionalStandings),
  teams: countTeams(regionalStandings),
  foreignTeams: countTeams(
    regionalStandings.filter(
      (team) => INSTITUTION_REGION_MAP.get(team.institution) !== "JPN",
    ),
  ),
  teamsPrelim: countTeams(prelimsStandings),
  univsPrelim: countUniversities(prelimsStandings),
};

export const Yokohama: Regional = {
  contestDate: "2026-12-06",
  site: "Yokohama",
  region: "JPN",
  dates: { start: "2026-12-05", end: "2026-12-06" },
  location: "Yokohama, Japan",
  venue: {
    name: "Yokohama Sanbo Hall (横浜産貿ホール)",
    address: "2 Yamashita-cho, Naka-ku, Yokohama, 231-0023 Japan",
  },
  icpcCode: "Yokohama-2027",
  url: "https://icpc.jp/2026/",
  status: RegionalStatus.regionalsFinished,
  score: regionScore(JAPAN_REGION_SCORE),
  scoreDetails: JAPAN_REGION_SCORE,
  scoreboard: regionalStandings,
  lastYear: Yokohama2026,
  disclaimer: (
    <>
      Scoreboard is not yet published in the ICPC system. It is read off the
      Yes/No session of the{" "}
      <a href="https://www.youtube.com/watch?v=IgQYtLc1asE">
        contest broadcast
      </a>{" "}
      on 2026-12-06.
    </>
  ),
};
