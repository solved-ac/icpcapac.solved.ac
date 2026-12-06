import { Taichung as Taichung2026 } from "../../2026/taichung/region";
import {
  type Regional,
  RegionalStatus,
  type TeamInStandingsLike,
} from "../../types";
import {
  countTeamNames,
  countTeams,
  countUniversities,
  type RegionScoreArgs,
  regionScore,
} from "../regionScore";
import prelimsOnlineStandings from "./Taiwan2027OnlineStandings.json";
import prelimsPrivateUSStandings from "./Taiwan2027PrivateUStandings.json";
import prelimsTechUSStandings from "./Taiwan2027TechUStandings.json";
import regionalTeams from "./Yunlin2027Teams.json";

// Remove duplicate teams in prelims standings:
// in Taiwan, one team can participate in multiple prelims contests
// (both TOPC and PUPC / both TOPC and TUPC)
const TAIWAN_PRELIMS_ALL_STANDINGS = (() => {
  const prelimsAllStandings: TeamInStandingsLike[] = [];
  const teamOccurSet = new Set<string>();
  [
    prelimsOnlineStandings,
    prelimsPrivateUSStandings,
    prelimsTechUSStandings,
  ].forEach((prelimsStandings) => {
    prelimsStandings.forEach((team) => {
      const { teamName, institution } = team;
      if (team.problemsSolved === 0) return;
      if (!teamOccurSet.has(`${teamName}$$${institution}`)) {
        teamOccurSet.add(`${teamName}$$${institution}`);
        prelimsAllStandings.push(team);
      }
    });
  });
  return prelimsAllStandings;
})();

// `regionalTeams` is the "ICPC Team List" of the contest guide of
// 2026-12-04, https://www.icpc.tw/media/2026/icpc2026-contest-guide-20261204.pdf:
// 100 domestic and 10 foreign teams, as accepted on icpc.global.
const TAIWAN_REGION_SCORE: RegionScoreArgs = {
  univs: countUniversities(regionalTeams),
  teams: countTeamNames(regionalTeams),
  foreignTeams: countTeamNames(
    regionalTeams.filter((team) => team.country !== "Taiwan"),
  ),
  teamsPrelim: countTeams(TAIWAN_PRELIMS_ALL_STANDINGS),
  univsPrelim: countUniversities(TAIWAN_PRELIMS_ALL_STANDINGS),
};

export const Yunlin: Regional = {
  contestDate: "2026-12-13",
  site: "Yunlin",
  region: "TWN",
  dates: { start: "2026-12-12", end: "2026-12-14" },
  location: "Douliu, Yunlin, Taiwan",
  venue: {
    name: "Gymnasium, National Yunlin University of Science and Technology (YunTech)",
  },
  icpcCode: "Taipei-2027",
  url: "https://www.icpc.tw/en/events/2026/",
  status: RegionalStatus.preliminariesFinished,
  score: regionScore(TAIWAN_REGION_SCORE),
  scoreDetails: TAIWAN_REGION_SCORE,
  regionalTeams,
  lastYear: Taichung2026,
  disclaimer: (
    <>
      The team list is converted from the{" "}
      <a href="https://www.icpc.tw/media/2026/icpc2026-contest-guide-20261204.pdf">
        contest guide
      </a>{" "}
      of 2026-12-04. The preliminary counts are from the official standings of
      TOPC, TUPC and PUPC.
    </>
  ),
};
