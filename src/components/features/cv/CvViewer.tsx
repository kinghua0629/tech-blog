import {
	Component,
	lazy,
	type MouseEvent,
	type ReactElement,
	type ReactNode,
	Suspense,
	useEffect,
	useRef,
	useState,
} from "react";

const CvPages = lazy(() => import("./CvPages"));

export type CvViewerProps = {
	/** Cross-origin readable URL of the PDF file. */
	src: string;
	/** File name suggested when the visitor downloads the CV. */
	fileName: string;
};

const BUTTON_CLASS =
	"btn-regular inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium no-underline active:scale-95";

function Icon({ children }: { children: ReactNode }): ReactElement {
	return (
		<svg
			aria-hidden="true"
			className="size-4 shrink-0"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			{children}
		</svg>
	);
}

type ErrorBoundaryProps = {
	fallback: ReactNode;
	children: ReactNode;
};

type ErrorBoundaryState = {
	failed: boolean;
};

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
	state: ErrorBoundaryState = { failed: false };

	static getDerivedStateFromError(): ErrorBoundaryState {
		return { failed: true };
	}

	render(): ReactNode {
		return this.state.failed ? this.props.fallback : this.props.children;
	}
}

export default function CvViewer({
	src,
	fileName,
}: CvViewerProps): ReactElement {
	const [mounted, setMounted] = useState(false);
	const [rendered, setRendered] = useState(false);
	const getData = useRef<(() => Promise<Uint8Array>) | null>(null);

	useEffect(() => {
		setMounted(true);
	}, []);

	async function handleDownload(event: MouseEvent<HTMLAnchorElement>) {
		event.preventDefault();
		try {
			let blob: Blob;
			if (getData.current) {
				const data = await getData.current();
				blob = new Blob([new Uint8Array(data)], { type: "application/pdf" });
			} else {
				const response = await fetch(src);
				if (!response.ok) throw new Error("Failed to fetch PDF");
				blob = await response.blob();
			}
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = fileName;
			link.click();
			setTimeout(() => URL.revokeObjectURL(url), 10_000);
		} catch {
			window.location.assign(src);
		}
	}

	return (
		<div className="not-prose @container mt-4">
			<div className="mb-4 flex flex-wrap gap-3">
				<a
					className={BUTTON_CLASS}
					href={src}
					download={fileName}
					onClick={handleDownload}
				>
					<Icon>
						<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
						<path d="M7 11l5 5l5 -5" />
						<path d="M12 4v12" />
					</Icon>
					Download here
				</a>
				<a
					className={BUTTON_CLASS}
					href={src}
					target="_blank"
					rel="noopener noreferrer"
				>
					<Icon>
						<path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" />
						<path d="M11 13l9 -9" />
						<path d="M15 4h5v5" />
					</Icon>
					Open in new tab
				</a>
			</div>

			<ErrorBoundary
				fallback={
					<p
						role="alert"
						className="rounded-xl border border-(--line-divider) p-4 text-sm text-75"
					>
						无法在此处渲染 CV，请使用上方按钮下载或在新标签页打开。The CV could
						not be rendered here. Please use the buttons above.
					</p>
				}
			>
				<div className="relative min-h-[calc(100cqw*792/612)] overflow-hidden rounded-xl border border-(--line-divider) bg-white shadow-sm">
					{mounted && !rendered && (
						<p
							role="status"
							className="absolute inset-x-0 top-1/3 text-center text-sm text-gray-500"
						>
							Loading CV...
						</p>
					)}
					{mounted && (
						<Suspense fallback={null}>
							<CvPages
								src={src}
								onReady={(read) => {
									getData.current = read;
								}}
								onRendered={() => setRendered(true)}
							/>
						</Suspense>
					)}
				</div>
			</ErrorBoundary>
		</div>
	);
}
