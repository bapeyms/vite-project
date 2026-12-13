import { useContext } from "react";
import { ButtonTypes, SiteButtons } from "../../features/site_buttons/ui/SiteButtons";
import AppContext from "../../features/context/lib/AppContext";

export default function About() {
    const {addToast} = useContext(AppContext);
    const onPrimaryClick = () => {
        addToast({
            title: "Demo",
            message: "Default toast",
            type: "info"
        });
    };
    
    const onSecondaryClick = () => {
        addToast({
            title: "Demo",
            message: "Long toast, TAP ME!",
            type: "warning",
            interval: 10,
            action: () => alert("Toast clicked!")
        });
    };

    const onDangerClick = () => {
        addToast({
            title: "Demo",
            message: "Urgent toast",
            type: "error",
            isUrgent: true
        });
    };

    return <>
    <h1>ITSTEP University</h1>
    <SiteButtons action={onPrimaryClick} title="Button" buttonType={ButtonTypes.primary} />
    <SiteButtons action={onSecondaryClick} title="Button" buttonType={ButtonTypes.secondary} />
    <SiteButtons title="Button" buttonType={ButtonTypes.disabled} />
    <SiteButtons action={onDangerClick} title="Button" buttonType={ButtonTypes.danger} />
    </>;
}