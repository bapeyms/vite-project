import { useContext } from "react";
import { ButtonTypes, SiteButtons } from "../../features/site_buttons/ui/SiteButtons";
import AppContext from "../../features/context/lib/AppContext";

export default function About() {
    const {addToast} = useContext(AppContext);
    const onPrimamaryClick = () => {
        addToast({
            message: "Default toast " + Math.random()
        });
    };

    const onSecondaryClick = () => {
        addToast({
            message: "Long toast " + Math.random(),
            interval: 10
        });
    };

    return <>
    <h1>ITSTEP University</h1>
    <SiteButtons action={onPrimamaryClick} title="Button" buttonType={ButtonTypes.primary} />
    <SiteButtons action={onSecondaryClick} title="Button" buttonType={ButtonTypes.secondary} />
    <SiteButtons title="Button" buttonType={ButtonTypes.disabled} />
    <SiteButtons title="Button" buttonType={ButtonTypes.danger} />
    </>;
}