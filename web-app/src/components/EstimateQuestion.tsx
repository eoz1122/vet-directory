import { Link } from 'react-router-dom';

type EstimateQuestionProps = {
    german: string;
    english: string;
    showInvoiceLink?: boolean;
};

export default function EstimateQuestion({ german, english, showInvoiceLink = true }: EstimateQuestionProps) {
    return (
        <aside aria-label="Ask the practice" className="guide-note not-prose my-6">
            <p className="text-sm font-bold text-primary">Ask the practice</p>
            <p lang="de" className="mt-3 font-semibold">„{german}“</p>
            <p lang="en" className="mt-2">{english}</p>
            {showInvoiceLink && (
                <Link to="/blog/vet-costs-germany#invoice" className="mt-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                    How to read an itemised German vet bill
                </Link>
            )}
        </aside>
    );
}
