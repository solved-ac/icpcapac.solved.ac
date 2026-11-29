import { HCMC as HCMC2026 } from "../../2026/hcmc/region";
import { isVNMHighSchool } from "../../institutions/institution";
import { type Regional, RegionalStatus } from "../../types";
import {
  countTeamNames,
  countTeams,
  countUniversities,
  type RegionScoreArgs,
  regionScore,
} from "../regionScore";
import domesticTeams from "./Danang2027DomesticTeams.json";
import prelimsStandings from "./Vietnam2027NationalScoreboard.json";

const VIETNAM_PRELIM_TEAMS = prelimsStandings.filter(
  (team) => !isVNMHighSchool(team.institution),
);

// `domesticTeams` is the 104 teams selected from the national contest, from
// the list of 13 November 2026 on
// https://www.olp.vn/icpc-asia-việt-nam/đăng-ký-icpc-vietnam, with
// institution names as icpc.global spells them in the national standings.
// The list marks 20 of them as taken from the waiting list. icpc.global
// lists 103 domestic teams accepted as of 2026-11-30.

// Foreign teams accepted on icpc.global as of 2026-11-30 (registration is
// open until 2026-12-01). Their names are not public.
const FOREIGN_TEAMS_ACCEPTED = 32;
// Last season the foreign teams at the five sites came from about two
// universities for every three teams.
const FOREIGN_UNIVS_ESTIMATE = 21;

const VIETNAM_REGION_SCORE: RegionScoreArgs = {
  univs: countUniversities(domesticTeams) + FOREIGN_UNIVS_ESTIMATE,
  teams: countTeamNames(domesticTeams) + FOREIGN_TEAMS_ACCEPTED,
  foreignTeams: FOREIGN_TEAMS_ACCEPTED,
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
  status: RegionalStatus.preliminariesFinished,
  score: regionScore(VIETNAM_REGION_SCORE),
  scoreDetails: VIETNAM_REGION_SCORE,
  regionalTeams: domesticTeams,
  lastYear: HCMC2026,
  disclaimer: (
    <>
      The domestic team list is converted from the list of 13 November 2026 on{" "}
      <a href="https://www.olp.vn/icpc-asia-việt-nam/đăng-ký-icpc-vietnam">
        olp.vn
      </a>
      . The foreign teams are not announced: the site score counts the{" "}
      {FOREIGN_TEAMS_ACCEPTED} foreign teams accepted on icpc.global so far,
      from an estimated {FOREIGN_UNIVS_ESTIMATE} universities. The preliminary
      counts are from the official standings of the 2026 Vietnam National
      Contest.
    </>
  ),
};
