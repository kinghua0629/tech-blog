import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?worker&url";
import { type ReactElement, useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import "./cv.css";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export type CvPagesProps = {
	src: string;
	onReady: (getData: () => Promise<Uint8Array>) => void;
	onRendered: () => void;
};

export default function CvPages({
	src,
	onReady,
	onRendered,
}: CvPagesProps): ReactElement {
	const container = useRef<HTMLDivElement>(null);
	const [width, setWidth] = useState(0);
	const [pageCount, setPageCount] = useState(0);

	useEffect(() => {
		if (!container.current) return;
		setWidth(container.current.clientWidth);
		const observer = new ResizeObserver(([entry]) => {
			setWidth(Math.floor(entry.contentRect.width));
		});
		observer.observe(container.current);
		return () => observer.disconnect();
	}, []);

	const pageNumbers = Array.from({ length: pageCount }, (_, i) => i + 1);

	return (
		<div ref={container}>
			<Document
				file={src}
				loading={null}
				externalLinkTarget="_blank"
				externalLinkRel="noopener noreferrer"
				onLoadSuccess={(pdf) => {
					setPageCount(pdf.numPages);
					onReady(() => pdf.getData());
				}}
			>
				{width > 0 &&
					pageNumbers.map((pageNumber) => (
						<Page
							key={`cv-page-${pageNumber}`}
							pageNumber={pageNumber}
							width={width}
							loading={null}
							onRenderSuccess={onRendered}
						/>
					))}
			</Document>
		</div>
	);
}
