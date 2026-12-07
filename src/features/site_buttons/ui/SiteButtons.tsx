import './SiteButtons.css';

const ButtonTypes = {
    primary: "primary",
    secondary: "secondary",
    danger: "danger",
    disabled: "disabled"
} as const;

type ButtonTypes = typeof ButtonTypes[keyof typeof ButtonTypes];

function SiteButtons(
    {buttonType, title, action}: 
    {
        buttonType: ButtonTypes,
        title: string,
        action?: () => void
    }) {

    return <button
        type="button"
        className={"site-button site-button-" + buttonType}
        onClick={() => {if(action) action();}}>
            {title}
    </button>;
}

export { ButtonTypes, SiteButtons };