import { CSSProperties } from "react";
import "./styles.scss";
import { SpinnerProps } from "./types";

const Spinner = ({ size, color }: SpinnerProps) => {
    const style = { "--sk-size": size, "--sk-color": color } as CSSProperties;
    return (
        <div style={style} className="spinner-ctx">
            <div className="sk-cube-grid">
                <div className="sk-cube sk-cube1" />
                <div className="sk-cube sk-cube2" />
                <div className="sk-cube sk-cube3" />
                <div className="sk-cube sk-cube4" />
                <div className="sk-cube sk-cube5" />
                <div className="sk-cube sk-cube6" />
                <div className="sk-cube sk-cube7" />
                <div className="sk-cube sk-cube8" />
                <div className="sk-cube sk-cube9" />
            </div>
        </div>
    );
};

export default Spinner;
