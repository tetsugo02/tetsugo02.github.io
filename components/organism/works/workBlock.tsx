"use client";

import { ArrowUpRight, CalendarDays, Landmark, Users } from "lucide-react";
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
import { formatWorkDate, getLinkLabel, getWorkTypeDotClass } from "@/lib/workHelper";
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
	// The type label already says "Open Source" on OSS cards.
	const tags = (work.badges ?? [])
		.filter((badge) => !(work.workType === "oss" && badge.name === "Open Source"))
		.slice(0, 4);

	return (
		<Dialog>
			<article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-[border-color,box-shadow] duration-200 hover:border-foreground/25 hover:shadow-lg">
				{isPublication ? (
					<div className="flex aspect-[1200/630] flex-col justify-end bg-violet-50 p-5 dark:bg-violet-950/40">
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
				) : work.imageUrl ? (
					<OgPreviewImage
						src={work.imageUrl}
						fallback={primaryLink ? new URL(primaryLink).hostname : labels.noPreview}
						loading={work.pinned ? "eager" : "lazy"}
						className="aspect-[1200/630] border-b border-border"
						imageClassName="object-cover dark:brightness-90"
					/>
				) : (
					<div className="flex aspect-[1200/630] items-center justify-center border-b border-border bg-muted/40 px-5 text-xs text-muted-foreground">
						<span className="truncate">
							{primaryLink ? new URL(primaryLink).hostname : labels.noPreview}
						</span>
					</div>
				)}

				<div className="flex flex-1 flex-col p-5">
					<div className="flex items-center gap-2 text-xs text-muted-foreground">
						<span
							aria-hidden="true"
							className={`size-2 rounded-full ${getWorkTypeDotClass(work.workType)}`}
						/>
						<span className="font-medium">{labels.types[work.workType]}</span>
						{work.date && (
							<span className="ml-auto tabular-nums">{formatWorkDate(work.date)}</span>
						)}
					</div>

					<h3 className="mt-3 text-base font-semibold leading-snug">
						<DialogTrigger asChild>
							<button
								type="button"
								className="cursor-pointer text-left [overflow-wrap:anywhere] after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring"
							>
								{work.title}
							</button>
						</DialogTrigger>
					</h3>
					{isPublication && work.authors && work.authors.length > 0 && (
						<p className="mt-2 text-xs leading-5">{work.authors.join(", ")}</p>
					)}
					<p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
						{work.description}
					</p>

					<div className="mt-auto">
						{tags.length > 0 && (
							<ul className="flex flex-wrap gap-1.5 pt-4">
								{tags.map((badge) => {
									const Icon = getIconByName(badge.iconName);
									return (
										<li
											key={badge.name}
											className="flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs leading-4 text-muted-foreground"
										>
											{Icon && <Icon aria-hidden="true" className="size-3" />}
											{badge.name}
										</li>
									);
								})}
							</ul>
						)}

						<div className="mt-4 flex items-center justify-between gap-4 border-t border-border pt-3 text-sm">
							<span
								aria-hidden="true"
								className="shrink-0 font-medium underline-offset-4 group-hover:underline"
							>
								{labels.viewDetails}
							</span>
							{primaryLink && (
								<a
									href={primaryLink}
									target="_blank"
									rel="noopener noreferrer"
									className="relative z-10 -my-2 flex min-w-0 items-center gap-1 rounded-sm py-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
								>
									<span className="truncate">
										{isPublication ? labels.viewPaper : getLinkLabel(primaryLink)}
									</span>
									<ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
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
								{formatWorkDate(work.date)}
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
