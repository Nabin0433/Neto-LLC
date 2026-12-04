import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
export function WorkGateway() {
  if (projects.some((p) => p.approved)) return null;
  return (
    <div id="work" className="work-gateway container">
      <p className="eyebrow">EXPLORE WHAT WE CAN BUILD TOGETHER</p>
      <a href="/work">
        Your next idea starts a conversation. <ArrowUpRight size={22} />
      </a>
    </div>
  );
}
