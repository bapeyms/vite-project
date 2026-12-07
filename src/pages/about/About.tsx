import { ButtonTypes, SiteButtons } from "../../features/site_buttons/ui/SiteButtons";

export default function About() {
    return <>
    <h1>ITSTEP University</h1>
    <SiteButtons title="Button" buttonType={ButtonTypes.primary} />
    <SiteButtons title="Button" buttonType={ButtonTypes.secondary} />
    <SiteButtons title="Button" buttonType={ButtonTypes.disabled} />
    <SiteButtons title="Button" buttonType={ButtonTypes.danger} />
    </>;
}