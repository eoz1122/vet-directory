import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { StrictMode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import ScrollToTop from './ScrollToTop';

describe('ScrollToTop', () => {
    beforeEach(() => {
        vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
        vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
            callback(0);
            return 1;
        });
        vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined);
        Object.defineProperty(window, 'scrollY', {
            configurable: true,
            value: 200,
        });
    });

    afterEach(() => {
        cleanup();
        vi.restoreAllMocks();
    });

    describe('guide fragments on reload', () => {
        beforeEach(() => {
            vi.spyOn(document, 'readyState', 'get').mockReturnValue('interactive');
            vi.stubGlobal('performance', { now: () => 0, getEntriesByType: () => [{ type: 'reload' }] });
        });

        afterEach(() => vi.unstubAllGlobals());

        function loadFragment(guide = true) {
            return render(<MemoryRouter initialEntries={['/guide#fares']}>
                <ScrollToTop />
                <article className={guide ? 'guide-article' : 'directory'}>
                    <h2 id="fares">Fares</h2>
                </article>
            </MemoryRouter>);
        }

        it('measures a guide heading after the browser restores the previous offset', () => {
            loadFragment();
            const heading = screen.getByRole('heading', { name: 'Fares' });
            vi.spyOn(heading, 'getBoundingClientRect').mockReturnValue({ top: -116 } as DOMRect);
            fireEvent(window, new Event('pageshow'));
            expect(window.scrollTo).toHaveBeenLastCalledWith({ behavior: 'auto', top: 68 });
            vi.mocked(window.scrollTo).mockClear();
            fireEvent(window, new Event('pageshow'));
            expect(window.scrollTo).not.toHaveBeenCalled();
        });

        it.each(['wheel', 'touchstart', 'pointerdown', 'keydown'])('respects %s before the page finishes loading', type => {
            loadFragment();
            vi.mocked(window.scrollTo).mockClear();
            fireEvent(window, new Event(type));
            fireEvent(window, new Event('pageshow'));
            expect(window.scrollTo).not.toHaveBeenCalled();
        });

        it('removes pending reload work on unmount', () => {
            const { unmount } = loadFragment();
            unmount();
            vi.mocked(window.scrollTo).mockClear();
            fireEvent(window, new Event('pageshow'));
            expect(window.scrollTo).not.toHaveBeenCalled();
        });

        it('retains the existing behaviour outside guide articles', () => {
            loadFragment(false);
            expect(window.scrollTo).toHaveBeenCalledTimes(1);
            fireEvent(window, new Event('pageshow'));
            expect(window.scrollTo).toHaveBeenCalledTimes(1);
        });
    });

    it('scrolls ordinary route changes to the top', async () => {
        render(
            <MemoryRouter initialEntries={['/guide']}>
                <ScrollToTop />
            </MemoryRouter>,
        );

        await waitFor(() => {
            expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
        });
    });

    it('scrolls an initial hash visit to the matching section with the header offset', async () => {
        render(
            <MemoryRouter initialEntries={['/guide#how-to-choose']}>
                <ScrollToTop />
                <div
                    id="how-to-choose"
                    ref={(element) => {
                        if (element) {
                            element.getBoundingClientRect = () => ({
                                bottom: 500,
                                height: 80,
                                left: 0,
                                right: 300,
                                top: 420,
                                width: 300,
                                x: 0,
                                y: 420,
                                toJSON: () => ({}),
                            });
                        }
                    }}
                />
            </MemoryRouter>,
        );

        await waitFor(() => {
            expect(window.scrollTo).toHaveBeenCalledWith({
                behavior: 'auto',
                top: 604,
            });
        });
    });

    it('waits for a lazy route to render the hash target', async () => {
        render(
            <MemoryRouter initialEntries={['/guide#labels']}>
                <ScrollToTop />
            </MemoryRouter>,
        );

        const target = document.createElement('span');
        target.id = 'labels';
        target.getBoundingClientRect = () => ({
            bottom: 700,
            height: 0,
            left: 0,
            right: 300,
            top: 700,
            width: 300,
            x: 0,
            y: 700,
            toJSON: () => ({}),
        });
        document.body.appendChild(target);

        await waitFor(() => {
            expect(window.scrollTo).toHaveBeenCalledWith({
                behavior: 'auto',
                top: 884,
            });
        });
    });

    it('honours a larger per-section scroll margin for sticky-header clearance', async () => {
        render(
            <MemoryRouter initialEntries={['/vets/stuttgart#local-booking-notes']}>
                <ScrollToTop />
                <section id="local-booking-notes" style={{ scrollMarginTop: '160px' }} ref={element => {
                    if (element) element.getBoundingClientRect = () => ({ top: 420 } as DOMRect);
                }} />
            </MemoryRouter>,
        );
        await waitFor(() => {
            expect(window.scrollTo).toHaveBeenCalledWith({ behavior: 'auto', top: 460 });
        });
    });

    it('uses the actual wrapped header height rather than a fixed 100 pixel offset', async () => {
        render(<MemoryRouter initialEntries={['/guide#fees']}>
            <ScrollToTop />
            <header data-sticky-site-header ref={element => {
                if (element) element.getBoundingClientRect = () => ({ height: 216 } as DOMRect);
            }} />
            <h2 id="fees" ref={element => {
                if (element) element.getBoundingClientRect = () => ({ top: 420 } as DOMRect);
            }}>Fees</h2>
        </MemoryRouter>);
        await waitFor(() => expect(window.scrollTo).toHaveBeenCalledWith({ behavior: 'auto', top: 388 }));
    });

    it('leaves same-document Back and Forward scrolling to the browser', async () => {
        function HistoryControls() {
            const navigate = useNavigate();
            return <><button onClick={() => navigate(-1)}>Back</button><button onClick={() => navigate(1)}>Forward</button></>;
        }
        render(<MemoryRouter initialEntries={['/guide#first', '/guide#second']} initialIndex={1}>
            <ScrollToTop /><HistoryControls /><h2 id="first">First</h2><h2 id="second">Second</h2>
        </MemoryRouter>);
        await waitFor(() => expect(window.scrollTo).toHaveBeenCalled());
        vi.mocked(window.scrollTo).mockClear();
        fireEvent.click(screen.getByRole('button', { name: 'Back' }));
        expect(window.scrollTo).not.toHaveBeenCalled();
        fireEvent.click(screen.getByRole('button', { name: 'Forward' }));
        expect(window.scrollTo).not.toHaveBeenCalled();
    });

    it('still positions same-page React Router PUSH links', async () => {
        function Jump() {
            const navigate = useNavigate();
            return <button onClick={() => navigate('#second')}>Jump</button>;
        }
        render(<MemoryRouter initialEntries={['/guide#first']}>
            <ScrollToTop /><Jump /><h2 id="first">First</h2><h2 id="second" ref={element => {
                if (element) element.getBoundingClientRect = () => ({ top: 500 } as DOMRect);
            }}>Second</h2>
        </MemoryRouter>);
        await waitFor(() => expect(window.scrollTo).toHaveBeenCalled());
        vi.mocked(window.scrollTo).mockClear();
        fireEvent.click(screen.getByRole('button', { name: 'Jump' }));
        expect(window.scrollTo).toHaveBeenCalledWith({ behavior: 'auto', top: 684 });
    });

    it('does not lose the initial bookmark jump to StrictMode effect cleanup', () => {
        const frames = new Map<number, FrameRequestCallback>();
        let nextFrame = 0;
        vi.mocked(window.requestAnimationFrame).mockImplementation(callback => {
            frames.set(++nextFrame, callback);
            return nextFrame;
        });
        vi.mocked(window.cancelAnimationFrame).mockImplementation(id => { frames.delete(id); });
        render(<StrictMode><MemoryRouter initialEntries={['/guide#fees']}>
            <ScrollToTop /><h2 id="fees" ref={element => {
                if (element) element.getBoundingClientRect = () => ({ top: 500 } as DOMRect);
            }}>Fees</h2>
        </MemoryRouter></StrictMode>);
        act(() => { for (const callback of frames.values()) callback(0); });
        expect(window.scrollTo).toHaveBeenCalledExactlyOnceWith({ behavior: 'auto', top: 684 });
    });
});
