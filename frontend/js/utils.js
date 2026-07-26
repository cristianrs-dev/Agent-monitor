export function getStatus(status){

    switch(status){

        case "online":
            return "🟢 Online";

        case "warning":
            return "🟡 Travado";

        case "offline":
            return "🔴 Offline";

        default:
            return "⚪ Desconectado";

    }

}

export function getClass(status){

    switch(status){

        case "online":
            return "online";

        case "warning":
            return "warning";

        case "offline":
            return "offline";

        default:
            return "";

    }

}