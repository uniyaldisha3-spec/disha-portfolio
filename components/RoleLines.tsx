import { site } from "@/content/site";

export default function RoleLines({ as: Tag = "div", className = "" }: { as?: "div" | "h1"; className?: string }) {
  const open = site.currentCompany.toLowerCase().startsWith("open");
  return (
    <Tag className={`role-lines ${className}`}>
      <span>{site.role} <b>{site.name}</b></span>
      {site.currentCompany && (
        <span>
          Currently {open ? <b>{site.currentCompany.toLowerCase()}</b> : <>at {site.currentCompanyUrl ? <a href={site.currentCompanyUrl}><b>{site.currentCompany}</b></a> : <b>{site.currentCompany}</b>}</>}
        </span>
      )}
    </Tag>
  );
}
