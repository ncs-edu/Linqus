export default function Page({ params }: { params: { num: string } }) {
    const num = decodeURIComponent(params.num);
    return (
        <p>num: {num}</p>
    );
}
