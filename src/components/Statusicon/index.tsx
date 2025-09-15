import { FilterStatus } from "@/types/filter.status";

import { CheckCircle, Circle } from "lucide-react-native"


export  function Statusicon({status}:{status:FilterStatus}){
    return status === FilterStatus.DONE ? (
        <CircleCheck size={18} color="#2C4681" />
    ) 
}