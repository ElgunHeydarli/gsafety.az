import React from 'react'
import { Link } from 'react-router-dom'

type Props = {
    styles?: React.CSSProperties,
    title: string;
    href?: string;
    onClickFunction?: () => void;
    class?: string;
    isButton?: boolean;
    type?: "button" | "submit" | "reset";
    icon?: React.JSX.Element;
}

const ButtonComponent: React.FC<Props> = (props) => {
    return (
        props.isButton ? (
            <button
                style={props.styles}
                type={props.type || "button"}
                onClick={(e) => {
                    e.stopPropagation();
                    if (props.onClickFunction) {
                        props.onClickFunction();
                    }
                }}
                className={`button-component ${props.class ? props.class : ""}`}>
                {props.title}
                {props.icon ? props.icon : null}
            </button>
        ) : (
            <Link
                onClick={(e) => {
                    e.stopPropagation();
                    if (props.onClickFunction) {
                        props.onClickFunction();
                    }
                }}
                to={props.href || ''} style={props.styles}
                className={`button-component ${props.class ? props.class : ""}`}>
                {props.title}
                {props.icon ? props.icon : null}
            </Link>
        )
    )
}

export default ButtonComponent