/// <reference types="react/canary" />

import { ViewTransition, type ComponentProps } from 'react';

export default function PageMain(props: ComponentProps<'main'>) {
    return (
        <ViewTransition name="kurpati-page" share="route-page" enter="route-page" exit="route-page" default="none">
            <main id="main" {...props} />
        </ViewTransition>
    );
}
