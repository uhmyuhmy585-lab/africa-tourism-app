
import { NativeTabs } from 'expo-router/native-tabs';

export default function TabLayout() {
  return (
    <NativeTabs>
      {/* Home */}
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{
            default: 'house',
            selected: 'house.fill',
          }}
          md={{
            default: 'home',
            selected: 'home_filled',
          }}
        />
      </NativeTabs.Trigger>

      {/* Explore Africa */}
      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{
            default: 'map',
            selected: 'map.fill',
          }}
          md={{
            default: 'travel_explore',
            selected: 'travel_explore',
          }}
        />
      </NativeTabs.Trigger>

      {/* My Trips */}
      <NativeTabs.Trigger name="planner">
        <NativeTabs.Trigger.Label>My Trips</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{
            default: 'airplane',
            selected: 'airplane',
          }}
          md={{
            default: 'luggage',
            selected: 'luggage',
          }}
        />
      </NativeTabs.Trigger>

      {/* Profile */}
      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{
            default: 'person.crop.circle',
            selected: 'person.crop.circle.fill',
          }}
          md={{
            default: 'account_circle',
            selected: 'account_circle',
          }}
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
