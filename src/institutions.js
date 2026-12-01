// Matched against the network owner name Cloudflare reports for the visitor's ASN.
// Best effort: the raw as_org is always stored, so you can re-query later and add patterns here.
const INSTITUTIONS = [
  ["Harvard", /harvard/i],
  ["Yale", /\byale\b/i],
  ["Stanford", /stanford/i],
  ["Columbia", /columbia univ/i],
  ["University of Chicago", /univ\w* of chicago/i],
  ["NYU", /new york univ/i],
  ["University of Pennsylvania", /univ\w* of pennsylvania/i],
  ["UC Berkeley", /california.*berkeley|berkeley/i],
  ["University of Michigan", /univ\w* of michigan/i],
  ["Duke", /\bduke univ/i],
  ["Northwestern", /northwestern univ/i],
  ["University of Virginia", /univ\w* of virginia/i],
  ["Cornell", /cornell/i],
  ["Georgetown", /georgetown/i],
  ["UCLA", /california.*los angeles|\bucla\b/i],
  ["USC", /univ\w* of southern california/i],
  ["Vanderbilt", /vanderbilt/i],
  ["UT Austin", /univ\w* of texas.*austin|texas at austin/i],
  ["Washington University in St. Louis", /washington univ/i],
  ["Boston University", /boston univ/i],
  ["Boston College", /boston college/i],
  ["George Washington", /george washington univ/i],
  ["Notre Dame", /notre dame/i],
  ["UNC", /univ\w* of north carolina/i],
  ["Emory", /emory/i],
  ["Fordham", /fordham/i],
  ["University of Minnesota", /univ\w* of minnesota/i],
  ["University of Wisconsin", /univ\w* of wisconsin/i],
  ["Ohio State", /ohio state univ/i],
  ["University of Washington", /univ\w* of washington/i],
  ["Texas A&M", /texas a&m|texas a & m/i],
  ["Baylor", /baylor/i],
  ["SMU", /southern methodist/i],
];

const EDUCATION = /univ|college|school of|institute of tech|\.edu\b|educause|internet2|research and education|academic/i;

export function matchInstitution(asOrg) {
  if (!asOrg) return { institution: null, isEducation: false };
  const hit = INSTITUTIONS.find(([, re]) => re.test(asOrg));
  return { institution: hit ? hit[0] : null, isEducation: Boolean(hit) || EDUCATION.test(asOrg) };
}
