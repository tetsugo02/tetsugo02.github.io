import type { WorkType } from "@/types/workBlockType";

const workTypeDotClass: Record<WorkType, string> = {
	event: "bg-amber-500",
	oss: "bg-emerald-500",
	article: "bg-sky-500",
	publication: "bg-violet-500",
	other: "bg-slate-400",
};

export const getWorkTypeDotClass = (type: WorkType) => workTypeDotClass[type];

/** "2026-6" -> "2026.06" */
export const formatWorkDate = (date: string) =>
	date
		.split("-")
		.map((part) => part.padStart(2, "0"))
		.join(".");

export const getLinkLabel = (url: string) => {
	const host = new URL(url).hostname.replace(/^www\./, "");
	if (host === "github.com") return "GitHub";
	if (host === "qiita.com") return "Qiita";
	if (host === "huggingface.co") return "Hugging Face";
	return host;
};
