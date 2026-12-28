import type { Metadata } from "next";
import AccountingHelper from "@/components/accounting/AccountingHelper";
import { SITE } from "@/lib/data/site";

export const metadata: Metadata = {
  title: `會計小幫手 ｜ ${SITE.brand}`,
  description: "艾飛樂會計小幫手：接案報價、商品成本、發票稅務、薪資設立試算，以及每日記帳與 AI 會計問答。",
};

export default function AccountingPage() {
  return <AccountingHelper />;
}
