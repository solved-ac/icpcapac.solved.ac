import { Yokohama as Yokohama2026 } from "../../2026/yokohama/region";
import { type Regional, RegionalStatus } from "../../types";
import {
  countTeamNames,
  countTeams,
  countUniversities,
  type RegionScoreArgs,
  regionScore,
} from "../regionScore";
import prelimsStandings from "./Japan2027OnlineFirstRoundStandings.json";
import domesticTeams from "./Yokohama2027DomesticTeams.json";
import foreignTeams from "./Yokohama2027ForeignTeams.json";

// The 61 teams listed on the contest's live site,
// https://icpcsec.firebaseapp.com/, on 2026-12-05; icpc.global lists 61
// accepted teams as well. `domesticTeams` is the 50 teams selected in the
// domestic round (rules A to D; the team that declined, E, is left out), from
// https://icpc.jp/2026/domestic/results/, and one more Japanese team that
// only the live site lists (single core, Kogakuin University).
// `foreignTeams` is the other 10.

const JAPAN_REGION_SCORE: RegionScoreArgs = {
  univs: countUniversities(foreignTeams, domesticTeams),
  teams: countTeamNames(foreignTeams, domesticTeams),
  foreignTeams: countTeamNames(foreignTeams),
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
  status: RegionalStatus.preliminariesFinished,
  score: regionScore(JAPAN_REGION_SCORE),
  scoreDetails: JAPAN_REGION_SCORE,
  regionalTeams: [...foreignTeams, ...domesticTeams],
  lastYear: Yokohama2026,
  disclaimer: (
    <>
      The team list is converted from the contest&rsquo;s live site,{" "}
      <a href="https://icpcsec.firebaseapp.com/">
        https://icpcsec.firebaseapp.com/
      </a>
      , and from{" "}
      <a href="https://icpc.jp/2026/domestic/results/">
        https://icpc.jp/2026/domestic/results/
      </a>
      .
    </>
  ),
};
