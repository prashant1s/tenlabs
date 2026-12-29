import { pageMeta } from "@/lib/library";
import { CompanyList } from "@/components/Library";
export const metadata = pageMeta("Company placement preparation paths", "Find Capgemini Exceller 2027 practice materials and campus placement study plans for TCS, Wipro, Infosys and Accenture.", "/companies");
export default function Companies() {
  return <section className="wrap interior"><div className="eyebrow">Placement preparation</div><h1>Company study paths</h1><p className="lead">Pick a company to get a suggested reading order and a practice interview prompt.</p><CompanyList/></section>;
}
