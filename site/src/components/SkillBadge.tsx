// src/components/SkillBadge.tsx

import reactNativeIcon from "../assets/react-native.svg";
import reactIcon from "../assets/react.svg";
import typescriptIcon from "../assets/typescript.svg";
import javascriptIcon from "../assets/javascript.svg";
import pythonIcon from "../assets/python.svg";
import expoIcon from "../assets/expo.svg";
import firebaseIcon from "../assets/firebase.svg";
import sqlIcon from "../assets/sql.svg";
import sqliteIcon from "../assets/sqlite.svg";
import gitIcon from "../assets/git.svg";
import twilioIcon from "../assets/twilio.svg";
import whatsappIcon from "../assets/whatsapp.svg";
import n8nIcon from "../assets/n8n.svg";
import geminiIcon from "../assets/gemini.svg";
import jsonIcon from "../assets/json.svg";
import apirestIcon from "../assets/apirest.svg";
import powerbiIcon from "../assets/powerbi.svg";
import insomniaIcon from "../assets/insomnia.svg";
import githubIcon from "../assets/github.svg";
import linkedinIcon from "../assets/linkedin.svg";
import interfaceIcon from "../assets/interface.svg";
import excelIcon from "../assets/excel.svg";
import csvIcon from "../assets/csv.svg";
import integrationIcon from "../assets/integration.svg";
import sdkIcon from "../assets/sdk.svg";
import reactnativeIcon2 from "../assets/reactnative2.svg";
import routerIcon from "../assets/router.svg";
import photoIcon from "../assets/photo.svg";
import imageIcon from "../assets/image.svg";
import folderIcon from "../assets/folder.svg";
import chartIcon from "../assets/chart.svg";
import webIcon from "../assets/web.svg";

type Props = {
    name: string;
};

const iconMap: Record<string, string> = {
    "React Native": reactNativeIcon,
    "React Native 0.88": reactnativeIcon2,
    "React": reactIcon,
    "TypeScript": typescriptIcon,
    "JavaScript": javascriptIcon,
    "Python": pythonIcon,
    "Expo": expoIcon,
    "Firebase": firebaseIcon,
    "SQL": sqlIcon,
    "SQLite": sqliteIcon,
    "Expo SQLite": sqliteIcon,
    "Git": gitIcon,
    "Twilio": twilioIcon,
    "n8n": n8nIcon,
    "WhatsApp": whatsappIcon,
    "Gemini": geminiIcon,
    "JSON": jsonIcon,
    "APIs REST": apirestIcon,
    "REST APIs": apirestIcon,
    "Power BI": powerbiIcon,
    "Insomnia": insomniaIcon,
    "LinkedIn": linkedinIcon,
    "GitHub": githubIcon,
    "Desenvolvimento de interfaces": interfaceIcon,
    "Interface Development": interfaceIcon,
    "Excel": excelIcon,
    "CSV": csvIcon,
    "Integração de sistemas": integrationIcon,
    "System Integration": integrationIcon,
    "Expo SDK 58": sdkIcon,
    "Expo Router": routerIcon,
    "expo-camera": photoIcon,
    "expo-image-picker": imageIcon,
    "expo-media-library": folderIcon,
    "react-native-gifted-charts": chartIcon,
    "react-native-webview": webIcon,
};

export default function SkillBadge({ name }: Props) {
    const icon = iconMap[name];

    return (
        <span className="skill-tag">
            {icon && <img src={icon} alt={name} className="skill-icon" />}
            {name}
        </span>
    );
}
