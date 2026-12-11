import { HCMC as HCMC2026 } from "../../2026/hcmc/region";
import {
  INSTITUTION_REGION_MAP,
  isVNMHighSchool,
} from "../../institutions/institution";
import { type Regional, RegionalStatus } from "../../types";
import {
  countTeams,
  countUniversities,
  type RegionScoreArgs,
  regionScore,
} from "../regionScore";
import regionalStandings from "./Danang2027Standings.json";
import prelimsStandings from "./Vietnam2027NationalScoreboard.json";

const VIETNAM_PRELIM_TEAMS = prelimsStandings.filter(
  (team) => !isVNMHighSchool(team.institution),
);

// TODO replace `regionalStandings` with the official standings once
// icpc.global publishes them:
//   node scripts/icpc_global_fetch.mjs standings HCMC-2027 <this file>
// Until then it is the frozen scoreboard of the contest,
// https://icpc.vnoi.info/contest/icpc/ranking/, with the submissions of the
// last hour as revealed in the closing ceremony broadcast on 2026-12-11.
// Team ids are the judge's, not icpc.global's.
//
// `Danang2027DomesticTeams.json` (the list of 13 November 2026 on
// https://www.olp.vn/icpc-asia-việt-nam/đăng-ký-icpc-vietnam) and
// `Danang2027ForeignTeams.json` are the team lists from before the results,
// kept as a record.

const VIETNAM_REGION_SCORE: RegionScoreArgs = {
  univs: countUniversities(regionalStandings),
  teams: countTeams(regionalStandings),
  foreignTeams: countTeams(
    regionalStandings.filter(
      (team) => INSTITUTION_REGION_MAP.get(team.institution) !== "VNM",
    ),
  ),
  teamsPrelim: countTeams(VIETNAM_PRELIM_TEAMS),
  univsPrelim: countUniversities(VIETNAM_PRELIM_TEAMS),
};

export const Danang: Regional = {
  contestDate: "2026-12-11",
  site: "Danang",
  region: "VNM",
  dates: { start: "2026-12-10", end: "2026-12-11" },
  location: "Danang, Vietnam",
  venue: {
    name: "Vietnam-Korea University of Information and Communication Technology (VKU)",
    address:
      "No. 470 Tran Dai Nghia Street, Ngu Hanh Son Ward, Da Nang City, Vietnam",
  },
  icpcCode: "HCMC-2027",
  url: "https://acm-icpc.olp.vn/",
  status: RegionalStatus.regionalsFinished,
  score: regionScore(VIETNAM_REGION_SCORE),
  scoreDetails: VIETNAM_REGION_SCORE,
  scoreboard: regionalStandings,
  lastYear: HCMC2026,
  disclaimer: (
    <>
      Scoreboard is not yet published in the ICPC system. It is converted from
      the frozen standings at{" "}
      <a href="https://icpc.vnoi.info/contest/icpc/ranking/">
        https://icpc.vnoi.info/contest/icpc/ranking/
      </a>{" "}
      and the reveal in the closing ceremony broadcast on 2026-12-11.
    </>
  ),
};
