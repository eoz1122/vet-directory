import type { ComponentProps, FormEventHandler, ReactNode } from 'react';

type PrivateSubmissionFormProps = Pick<ComponentProps<'form'>, 'ref' | 'className' | 'aria-busy' | 'children'> & {
    fallback: ReactNode;
    onSubmit: FormEventHandler<HTMLFormElement>;
};

export default function PrivateSubmissionForm({ fallback, ...props }: PrivateSubmissionFormProps) {
    if (typeof window === 'undefined' || window.__ESV_PRERENDER__) {
        return <p className={props.className}>{fallback}</p>;
    }

    // Only the JSON handler sends data. The dialog method disables native network submission.
    return <form {...props} noValidate method="dialog" />;
}
