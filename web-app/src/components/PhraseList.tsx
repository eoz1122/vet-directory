export default function PhraseList({ pairs }: { pairs: readonly (readonly [string, string])[] }) {
    return (
        <dl className="space-y-4">
            {pairs.map(([german, english]) => (
                <div key={german}>
                    <dt lang="de" className="font-bold">{german}</dt>
                    <dd className="m-0">{english}</dd>
                </div>
            ))}
        </dl>
    );
}
