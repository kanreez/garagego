import { Ionicons } from "@expo/vector-icons";
import { router, Tabs } from "expo-router";
import { ComponentProps } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Sidebar } from "../../components/Sidebar";
import { colors, fonts, shadow } from "../../constants/theme";
import { useHasGarages } from "../../hooks/useHasGarages";
import { useIsAdmin } from "../../hooks/useIsAdmin";
import { useIsWide } from "../../hooks/useIsWide";
import { useT } from "../../i18n";

type IconName = ComponentProps<typeof Ionicons>["name"];

function TabIcon({ name, focused }: { name: string; focused: boolean }) {
  return (
    <View
      style={{
        width: 56,
        height: 32,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: focused ? colors.accent : "transparent",
      }}
    >
      <Ionicons
        name={(focused ? name : `${name}-outline`) as IconName}
        size={20}
        color={focused ? colors.onAccent : colors.textMuted}
      />
    </View>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const wide = useIsWide();
  const { t } = useT();
  const hasGarages = useHasGarages();
  const isAdmin = useIsAdmin();
  return (
    <Tabs
      tabBar={wide ? (props) => <Sidebar {...props} /> : undefined}
      screenOptions={{
        ...(wide ? { tabBarPosition: "left" as const } : null),
        headerShown: false,
        tabBarActiveTintColor: colors.ink,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          position: "absolute",
          left: 0,
          right: 0,
          bottom: insets.bottom + 12,
          marginHorizontal: 16,
          height: 80,
          paddingTop: 8,
          paddingBottom: 8,
          borderRadius: 40,
          borderTopWidth: 1,
          borderWidth: 1,
          borderColor: colors.border,
          backgroundColor: colors.surface,
          ...shadow.float,
        },
        tabBarLabelPosition: "below-icon",
        tabBarLabelStyle: { fontFamily: fonts.semibold, fontSize: 12, lineHeight: 16, marginTop: 2 },
        tabBarIconStyle: { height: 32 },
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <Tabs.Screen name="index" options={{ title: t("tabs.find"), tabBarIcon: ({ focused }) => <TabIcon name="search" focused={focused} /> }} />
      <Tabs.Screen name="bookings" options={{ title: t("tabs.bookings"), tabBarIcon: ({ focused }) => <TabIcon name="key" focused={focused} /> }} />
      <Tabs.Screen
        name="garages"
        options={{ title: t("tabs.garages"), href: hasGarages ? undefined : null, tabBarIcon: ({ focused }) => <TabIcon name="home" focused={focused} /> }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            router.push("/host");
          },
        }}
      />
      <Tabs.Screen
        name="admin-tab"
        options={{ title: t("tabs.admin"), href: isAdmin ? undefined : null, tabBarIcon: ({ focused }) => <TabIcon name="shield-checkmark" focused={focused} /> }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            router.push("/admin");
          },
        }}
      />
      <Tabs.Screen name="profile" options={{ title: t("tabs.profile"), tabBarIcon: ({ focused }) => <TabIcon name="person" focused={focused} /> }} />
    </Tabs>
  );
}
