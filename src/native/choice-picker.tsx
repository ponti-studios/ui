import { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type TextStyle,
} from "react-native";

import {
  ChoiceList,
  VALUE_COLUMN_INSET,
  type ChoiceListColors,
  type ChoiceOption,
} from "./choice-list";
import { FormFooter } from "./form";

export type ChoicePickerColors = ChoiceListColors & { background: string };

/** What every picker needs to say and do, whether it sits in a sheet of its own or inside one. */
export interface ChoicePickerContent<T extends string = string> {
  title: string;
  /** What a screen reader calls the dismiss area behind the sheet. */
  closeLabel: string;
  choices: readonly ChoiceOption<T>[];
  selected: T;
  /** Tapping a row picks it, then the picker closes after a beat so the check is seen. */
  onSelect: (id: T) => void;
  footer?: string;
  /** One caption on the title's line, over the choices' `value` column, for example "in · out /1M". */
  valueLabel?: string;
  colors: ChoicePickerColors;
  /** Lets an app set its own title face. Defaults to the body face. */
  titleStyle?: TextStyle;
  testIDPrefix?: string;
}

/** How long the check stays on screen after a pick, before the picker closes. */
const PICK_CLOSE_DELAY_MS = 350;

/** Picks a row, then closes after a beat. The pending close is dropped if the picker goes away. */
function usePickAndClose<T extends string>(onSelect: (id: T) => void, onClose: () => void) {
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return useCallback(
    (id: T) => {
      onSelect(id);
      clearTimeout(timer.current);
      timer.current = setTimeout(onClose, PICK_CLOSE_DELAY_MS);
    },
    [onSelect, onClose],
  );
}

/** The title, with the value column's caption on the same line. The top of every picker. */
export function PickerHeader({
  title,
  valueLabel,
  colors,
  titleStyle,
}: {
  title: string;
  valueLabel?: string;
  colors: Pick<ChoicePickerColors, "foreground" | "mutedForeground">;
  titleStyle?: TextStyle;
}) {
  return (
    <View style={styles.header}>
      <Text
        accessibilityRole="header"
        style={[styles.title, { color: colors.foreground }, titleStyle]}
      >
        {title}
      </Text>
      {valueLabel ? (
        <Text
          accessible={false}
          numberOfLines={1}
          style={[styles.valueLabel, { color: colors.mutedForeground }]}
        >
          {valueLabel}
        </Text>
      ) : null}
    </View>
  );
}

/** The rows and the footer. No scroll and no header, so it can sit inside any scroll view. */
export function ChoicePickerBody<T extends string>({
  choices,
  selected,
  onSelect,
  footer,
  colors,
  title,
  testIDPrefix,
}: Pick<
  ChoicePickerContent<T>,
  "choices" | "selected" | "onSelect" | "footer" | "colors" | "title" | "testIDPrefix"
>) {
  return (
    <View style={styles.body}>
      <ChoiceList
        options={choices}
        selectedId={selected}
        onSelect={onSelect}
        colors={colors}
        accessibilityLabel={title}
        testIDPrefix={testIDPrefix}
      />
      {footer ? <FormFooter text={footer} colors={colors} /> : null}
    </View>
  );
}

/**
 * A picker that lives inside a sheet the app already has open (for example, a settings sheet that
 * swaps to it). It draws no modal of its own, and it does not scroll: the sheet around it does.
 */
export function ChoicePickerView<T extends string>({
  onClose,
  ...content
}: ChoicePickerContent<T> & { onClose: () => void }) {
  const onSelect = usePickAndClose(content.onSelect, onClose);
  return (
    <View style={styles.inline}>
      <PickerHeader
        title={content.title}
        valueLabel={content.valueLabel}
        colors={content.colors}
        titleStyle={content.titleStyle}
      />
      <ChoicePickerBody
        choices={content.choices}
        selected={content.selected}
        onSelect={onSelect}
        footer={content.footer}
        colors={content.colors}
        title={content.title}
        testIDPrefix={content.testIDPrefix}
      />
    </View>
  );
}

const SLIDE_DISTANCE = 480;

/**
 * A bottom sheet of a few named options, on its own. It is only as tall as its contents (up to most
 * of the screen), slides up over a dimmed backdrop, and slides back down on close. There is no
 * close button: picking a row closes it, and so does tapping the backdrop. Thames uses this; Omiro
 * uses ChoicePickerView inside its settings sheet.
 */
export function ChoicePicker<T extends string>({
  visible,
  onClose,
  ...content
}: ChoicePickerContent<T> & { visible: boolean; onClose: () => void }) {
  const onSelect = usePickAndClose(content.onSelect, onClose);
  // Stays mounted while the sheet slides out, then unmounts.
  const [mounted, setMounted] = useState(visible);
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setMounted(true);
      Animated.timing(progress, {
        toValue: 1,
        duration: 280,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
      return;
    }
    Animated.timing(progress, {
      toValue: 0,
      duration: 200,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) setMounted(false);
    });
  }, [visible, progress]);

  return (
    <Modal
      visible={mounted}
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.root}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={content.closeLabel}
          onPress={onClose}
          style={styles.backdropTouch}
        >
          <Animated.View style={[styles.backdrop, { opacity: progress }]} />
        </Pressable>
        <Animated.View
          style={[
            styles.sheet,
            { backgroundColor: content.colors.background },
            {
              transform: [
                {
                  translateY: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [SLIDE_DISTANCE, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <View
            style={[styles.grabber, { backgroundColor: content.colors.border }]}
            accessible={false}
          />
          <View style={styles.modalHeader}>
            <PickerHeader
              title={content.title}
              valueLabel={content.valueLabel}
              colors={content.colors}
              titleStyle={content.titleStyle}
            />
          </View>
          {/* The content sizes the sheet. Only a long list scrolls, inside the sheet's maximum height. */}
          <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
            <ChoicePickerBody
              choices={content.choices}
              selected={content.selected}
              onSelect={onSelect}
              footer={content.footer}
              colors={content.colors}
              title={content.title}
              testIDPrefix={content.testIDPrefix}
            />
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: "flex-end" },
  backdropTouch: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  backdrop: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(0, 0, 0, 0.35)",
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "85%",
    paddingBottom: 34,
  },
  inline: { gap: 0 },
  grabber: { alignSelf: "center", borderRadius: 2, height: 4, marginTop: 8, width: 36 },
  modalHeader: { paddingHorizontal: 24, paddingTop: 14 },
  header: {
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: 12,
  },
  title: { flexShrink: 1, fontSize: 24, fontWeight: "600", letterSpacing: -0.3 },
  valueLabel: { fontSize: 11, marginRight: VALUE_COLUMN_INSET },
  body: { gap: 16 },
  scroll: { flexGrow: 0, flexShrink: 1 },
  content: { paddingHorizontal: 24, paddingBottom: 8 },
});
