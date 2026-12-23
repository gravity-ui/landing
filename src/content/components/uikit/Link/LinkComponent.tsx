import {ArrowUpRightFromSquare} from '@gravity-ui/icons';
import {Icon, Link, LinkProps} from '@gravity-ui/uikit-v8';

export function LinkComponent({icon, children, ...props}: LinkProps & {icon: boolean}) {
    return (
        <Link {...props}>
            {children}
            {icon && (
                <>
                    {' '}
                    <Icon data={ArrowUpRightFromSquare} size={14} />
                </>
            )}
        </Link>
    );
}
