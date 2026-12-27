"use client";

import { ArrowUpRight, CalendarDays, Landmark, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { OgPreviewImage } from "@/components/ui/ogPreviewImage";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { getIconByName } from "@/lib/iconMapper";
import { getWorkTypeBadge } from "@/lib/workHelper";
import type { ResolvedWorkBlockType, WorkType } from "@/types/workBlockType";

interface WorkLabels {
	empty: string;
	noPreview: string;
	viewDetails: string;
	viewPaper: string;
	links: string;
	abstract: string;
	citation: string;
	close: string;
	types: Record<WorkType, string>;
}

export const WorkBlock = ({
	work,
	labels,
}: {
	work: ResolvedWorkBlockType;
	labels: WorkLabels;
}) => {
	const primaryLink = work.link?.[0];
	const isPublication = work.workType === "publication";
	const typeBadge = getWorkTypeBadge(work.workType);

	return (
		<Dialog>
			<article className="flex h-full min-h-[28rem] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg">
				{isPublication && (
					<div className="flex h-40 flex-col justify-end border-b border-violet-200 bg-violet-50 p-5 dark:border-violet-900/60 dark:bg-violet-950/40">
						<Landmark
							aria-hidden="true"
							className="mb-auto size-5 text-violet-700 dark:text-violet-300"
						/>
						<p className="text-2xl font-semibold tracking-tight text-violet-950 dark:text-violet-100">
							{work.conferenceShort ?? work.conference}
						</p>
						{work.conferenceShort && work.conference && (
							<p className="mt-1 line-clamp-2 text-xs leading-5 text-violet-900/80 dark:text-violet-200/80">
								{work.conference}
							</p>
						)}
					</div>
				)}
				{!isPublication &&
					(work.imageUrl ? (
						<OgPreviewImage
							src={work.imageUrl}
							fallback={primaryLink ? new URL(primaryLink).hostname : labels.noPreview}
							loading={work.pinned ? "eager" : "lazy"}
							className="h-40 border-b border-border"
							imageClassName="object-cover grayscale-[12%]"
						/>
					) : primaryLink ? (
						<a
							href={primaryLink}
							target="_blank"
							rel="noopener noreferrer"
							className="flex h-40 items-center justify-center gap-2 border-b border-border bg-muted/40 px-5 text-sm text-muted-foreground transition-colors hover:bg-muted"
						>
							<ArrowUpRight aria-hidden="true" className="size-5" />
							<span className="truncate">{new URL(primaryLink).hostname}</span>
						</a>
					) : (
						<div className="flex h-40 items-center justify-center border-b border-border bg-muted/40 text-xs text-muted-foreground">
							{labels.noPreview}
						</div>
					))}

				<div className="flex flex-1 flex-col p-5">
					<div className="flex items-start justify-between gap-4">
						<span
							className={`rounded-md border px-2 py-1 text-xs font-semibold ${typeBadge.className}`}
						>
							{labels.types[work.workType]}
						</span>
						{work.date && (
							<span className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground">
								<CalendarDays aria-hidden="true" className="size-3" />
								{work.date}
							</span>
						)}
					</div>

					<h2
						className={`mt-5 font-medium leading-snug ${isPublication ? "text-lg" : "text-xl"}`}
					>
						{work.title}
					</h2>
					{isPublication && work.authors && work.authors.length > 0 && (
						<p className="mt-2 text-sm leading-6">{work.authors.join(", ")}</p>
					)}
					<p
						className={`text-sm leading-7 text-muted-foreground ${
							isPublication ? "mt-3 line-clamp-3" : "mt-4 line-clamp-4"
						}`}
					>
						{work.description}
					</p>

					<div className="mt-auto pt-5">
						{work.badges && work.badges.length > 0 && (
							<ul className="flex flex-wrap gap-2">
								{work.badges.slice(0, 4).map((badge) => {
									const Icon = getIconByName(badge.iconName);
									return (
										<li key={badge.name}>
											<Badge
												variant="outline"
												className="rounded-sm border-border bg-transparent font-normal text-muted-foreground"
											>
												{Icon && <Icon aria-hidden="true" className="mr-1 size-3" />}
												{badge.name}
											</Badge>
										</li>
									);
								})}
							</ul>
						)}

						<div
							className={`flex gap-2 ${work.badges && work.badges.length > 0 ? "mt-4" : ""}`}
						>
							<DialogTrigger asChild>
								<button
									type="button"
									className="flex flex-1 items-center justify-between rounded-lg border border-border px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
								>
									{labels.viewDetails}
									{!isPublication && <ArrowUpRight aria-hidden="true" className="size-4" />}
								</button>
							</DialogTrigger>
							{isPublication && primaryLink && (
								<a
									href={primaryLink}
									target="_blank"
									rel="noopener noreferrer"
									className="flex flex-1 items-center justify-between rounded-lg border border-border px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
								>
									{labels.viewPaper}
									<ArrowUpRight aria-hidden="true" className="size-4" />
								</a>
							)}
						</div>
					</div>
				</div>
			</article>

			<DialogContent
				closeLabel={labels.close}
				className="max-h-[88vh] overflow-y-auto rounded-sm border-border bg-background p-6 shadow-xl sm:max-w-2xl sm:p-8"
			>
				<DialogHeader>
					<p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
						{labels.types[work.workType]}
					</p>
					<DialogTitle className="pr-8 text-left text-2xl font-medium leading-snug">
						{work.title}
					</DialogTitle>
					<DialogDescription className="sr-only">{work.description}</DialogDescription>
				</DialogHeader>

				{(work.authors?.length || work.conference || work.date) && (
					<div className="space-y-2 border-y border-border py-4 text-sm text-muted-foreground">
						{work.authors?.length ? (
							<p className="flex items-start gap-2">
								<Users aria-hidden="true" className="mt-1 size-4 shrink-0" />
								<span>{work.authors.join(", ")}</span>
							</p>
						) : null}
						{work.conference && (
							<p className="flex items-start gap-2">
								<Landmark aria-hidden="true" className="mt-1 size-4 shrink-0" />
								<span>{work.conference}</span>
							</p>
						)}
						{work.date && (
							<p className="flex items-center gap-2">
								<CalendarDays aria-hidden="true" className="size-4" />
								{work.date}
							</p>
						)}
					</div>
				)}

				<p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
					{work.description}
				</p>

				{work.abstract && (
					<section className="border-t border-border pt-5">
						<h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
							{labels.abstract}
						</h3>
						<p lang="en" className="mt-3 text-sm leading-7 text-muted-foreground">
							{work.abstract}
						</p>
					</section>
				)}

				{work.citation && (
					<section className="border-t border-border pt-5">
						<h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
							{labels.citation}
						</h3>
						<p lang="en" className="mt-3 select-all break-words text-sm leading-7 text-muted-foreground">
							{work.citation}
						</p>
					</section>
				)}

				{work.link && work.link.length > 0 && (
					<div className="border-t border-border pt-5">
						<h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
							{labels.links}
						</h3>
						<ul className="mt-3 space-y-2">
							{work.link.map((url) => (
								<li key={url}>
									<a
										href={url}
										target="_blank"
										rel="noopener noreferrer"
										className="flex items-start gap-2 break-all text-sm underline decoration-border underline-offset-4 hover:decoration-foreground"
									>
										<ArrowUpRight aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
										{url}
									</a>
								</li>
							))}
						</ul>
					</div>
				)}
			</DialogContent>
		</Dialog>
	);
};
