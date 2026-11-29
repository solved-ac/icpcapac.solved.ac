import { Jakarta as Jakarta2026 } from "../../2026/jakarta/region";
import { INSTITUTION_REGION_MAP } from "../../institutions/institution";
import { type Regional, RegionalStatus } from "../../types";
import {
  countTeams,
  countUniversities,
  type RegionScoreArgs,
  regionScore,
} from "../regionScore";
import prelimsStandings from "./Indonesia2027NationalStandings.json";
import regionalStandings from "./Jakarta2027Standings.json";

// TODO replace `regionalStandings` with the official standings once
// icpc.global publishes them:
//   node scripts/icpc_global_fetch.mjs standings Jakarta-2027 <this file>
// Until then it is the final scoreboard of the contest's DOMjudge, whose
// team ids are DOMjudge's, not icpc.global's.
//
// `Jakarta2027DomesticTeams.json` is the estimate of the local teams made
// before the contest, kept as a record; all 50 Indonesian teams that
// competed were in it.

const INDONESIA_REGION_SCORE: RegionScoreArgs = {
  univs: countUniversities(regionalStandings),
  teams: countTeams(regionalStandings),
  foreignTeams: countTeams(
    regionalStandings.filter(
      (team) => INSTITUTION_REGION_MAP.get(team.institution) !== "IDN",
    ),
  ),
  teamsPrelim: countTeams(prelimsStandings),
  univsPrelim: countUniversities(prelimsStandings),
};

export const Jakarta: Regional = {
  contestDate: "2026-11-29",
  site: "Jakarta",
  region: "IDN",
  dates: { start: "2026-11-28", end: "2026-11-30" },
  location: "Jakarta, Indonesia",
  venue: {
    name: "BINUS University, Anggrek Campus",
    address:
      "Jl. Kebon Jeruk Raya No. 27, Kebun Jeruk, Jakarta Barat 11530, Indonesia",
    mapUrl: "https://maps.app.goo.gl/yvfh18v6SN63ZHzY9",
  },
  icpcCode: "Jakarta-2027",
  url: "https://competition.binus.ac.id/icpc2026/",
  status: RegionalStatus.regionalsFinished,
  score: regionScore(INDONESIA_REGION_SCORE),
  scoreDetails: INDONESIA_REGION_SCORE,
  scoreboard: regionalStandings,
  lastYear: Jakarta2026,
  disclaimer: (
    <>
      Scoreboard is not yet published in the ICPC system. It is converted from
      the final standings at{" "}
      <a href="https://competition.binus.ac.id/contest/public">
        https://competition.binus.ac.id/contest/public
      </a>{" "}
      on 2026-11-30.
    </>
  ),
};
