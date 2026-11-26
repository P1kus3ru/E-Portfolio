interface CardProps {
    title: string,
    date: string,
    content: string,
    tags?: string[]
}

const Card = ({title, date, content, tags}: CardProps) => {
    return (
        <>
        <div className="card max-w-lg bg-base-200 dark:bg-neutral shadow-xl hover:bg-base-300 dark:hover:bg-base-200 animate-on-scroll">
            <div className="card-body">
                <div className="flex flex-col items-center gap-2">
                    <div className="text-primary dark:text-accent font-bold">{date}</div>
                    <div className="card-title mb-3 text-center">{title}</div>
                </div>
                <p>{content}</p>
                {tags && tags.length > 0 && (
                    <div className="flex flex-wrap justify-center gap-2 mt-3">
                        {tags.map((tag) => (
                            <span key={tag} className="badge badge-outline badge-primary dark:badge-accent">{tag}</span>
                        ))}
                    </div>
                )}
            </div>
        </div>
        </>
    );
}

export default Card;
