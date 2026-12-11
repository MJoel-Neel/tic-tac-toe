import { createBrowserRouter } from 'react-router-dom';
import Welcome from '../pages/welcome'
import GameInterface from '../pages/gameInterface';
import XoxoLayout from '../components/layout/xoxoLayout'
import NotFound from '../pages/notFound';
import Guide from '../pages/guide';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <XoxoLayout />,
        children: [
            {
                index: true,
                element: <Welcome />,
            },
            {
                path: '/game',
                element: <GameInterface />,
            },
            {
                path: '/guide',
                element: <Guide />,
            },
            {
                path: '*',
                element: <NotFound />

            }
        ]

    }
])