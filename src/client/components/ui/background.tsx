import React, { useEffect, useState } from "react";
import {  Image as KonvaImage} from "react-konva";
import backgroundImageSrc from "../../assets/background.jpg"
import { useWindowSize } from '../../hooks/useWindowSize';


const BackgroundImage: React.FC = () => {
    const [image, setImage] = useState<HTMLImageElement | null>(null);
    const {  width, height } = useWindowSize();

    useEffect(() => {
        const img = new window.Image();
        img.src = backgroundImageSrc;
        img.onload = () => {
            setImage(img);
        };
    }, []);

    return (
        image&& <KonvaImage x={0} y={0} width={width} height={height} image={image} />
    );
};

export default BackgroundImage;
