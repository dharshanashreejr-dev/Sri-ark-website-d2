import {ReactNode} from 'react';
import {Link} from 'react-router-dom';
export function Button({to,variant='primary',children}:{to:string;variant?:'primary'|'secondary'|'tertiary';children:ReactNode}){
 return <Link to={to} className={'cs-btn '+variant}>{children}</Link>}
