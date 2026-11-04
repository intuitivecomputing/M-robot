import {
    ACKNOWLEDGMENTS,
    ARXIV_URL,
    CODE_URL,
    CONTACT_EMAIL,
    COPYRIGHT_HOLDER,
    DOCS_URL,
    LICENSES,
    WEBSITE_REPO_URL,
    YEAR,
} from "../data/project";
import { Container, ExternalLink } from "./layout";

const links = [
    { href: ARXIV_URL, label: "arxiv" },
    { href: CODE_URL, label: "code" },
    { href: DOCS_URL, label: "docs" },
    { href: WEBSITE_REPO_URL, label: "website source" },
];

export function SiteFooter() {
    return (
        <footer className="mt-18 bg-ink text-on-dark-label">
            <Container className="flex flex-wrap justify-between gap-x-12 gap-y-6 pt-10 pb-12">
                <div>
                    <p className="font-mono text-xs leading-relaxed lowercase">
                        © {YEAR} {COPYRIGHT_HOLDER}
                    </p>
                    {ACKNOWLEDGMENTS && <p className="mt-3 max-w-xl text-sm leading-relaxed">{ACKNOWLEDGMENTS}</p>}
                </div>
                <div className="flex flex-col gap-2 font-mono text-xs md:items-end">
                    <p className="lowercase">
                        Software {LICENSES.software} · Hardware {LICENSES.hardware} · Content {LICENSES.content}
                    </p>
                    <p className="flex flex-wrap gap-x-5 gap-y-1">
                        {links.map(({ href, label }) => (
                            <ExternalLink key={label} href={href} className="text-on-dark no-underline hover:text-on-dark hover:underline">
                                {label}
                            </ExternalLink>
                        ))}
                        {CONTACT_EMAIL && (
                            <a href={`mailto:${CONTACT_EMAIL}`} className="text-on-dark no-underline hover:text-on-dark hover:underline">
                                {CONTACT_EMAIL}
                            </a>
                        )}
                    </p>
                </div>
            </Container>
        </footer>
    );
}
