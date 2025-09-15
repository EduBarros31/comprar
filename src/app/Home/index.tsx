import { View, Image } from "react-native";

import { Button } from "@/components/Button";

import { styles } from "./styles";

import { Input } from "@/components/Input";

import { Filter } from "@/components/Filter";

import { FilterStatus } from "@/types/filter.status";

export function Home() {
  return (
    <View style={styles.container}>
      <Image source={require("@/assets/logo.png")} style={styles.logo} />

      <View style={styles.form}>
        <Input placeholder="O que voce precisa comprar" />
        <Button title="Entrar" />
      </View>
      <View style={styles.content}>
        <Filter status={FilterStatus.DONE} isActive />
        <Filter status={FilterStatus.DONE} isActive={false} />

      </View>
    </View>
  );
}
