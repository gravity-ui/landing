import {Pagination, PaginationProps} from '@gravity-ui/uikit-v8';

export const PaginationComponent = (props: PaginationProps) => (
    <>
        <style>{`
            .pagination-preview {
                flex-wrap: wrap;
                justify-content: center;
                row-gap: var(--g-spacing-2);
                padding-inline: var(--g-spacing-2);
            }
        `}</style>
        <Pagination
            {...props}
            className="pagination-preview"
            page={Number(props.page) || 1}
            pageSize={Number(props.pageSize) || 10}
            total={Number(props.total)}
            pageSizeOptions={[1, 5, 10]}
        />
    </>
);
