import { useEffect, useRef } from "react";

export function SakugaInput({ label, placeholder, value, onChange, onEnter }) {
  const ref = useRef(null);
  const onChangeRef = useRef(onChange);
  const onEnterRef = useRef(onEnter);
  onChangeRef.current = onChange;
  onEnterRef.current = onEnter;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleInput = () => onChangeRef.current?.(el.value);
    const handleKeyDown = (e) => {
      if (e.key === "Enter" && onEnterRef.current) {
        e.preventDefault();
        onEnterRef.current();
      }
    };
    el.addEventListener("input", handleInput);
    el.addEventListener("keydown", handleKeyDown);
    return () => {
      el.removeEventListener("input", handleInput);
      el.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (el && el.value !== value) el.value = value;
  }, [value]);

  return <sakuga-input ref={ref} label={label} placeholder={placeholder} />;
}

export function SakugaTabs({ label, options, value, onChange }) {
  const ref = useRef(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const selectedIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleChange = (e) => onChangeRef.current?.(e.detail?.value ?? el.value);
    el.addEventListener("change", handleChange);
    return () => el.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (el && el.selected !== selectedIndex) el.selected = selectedIndex;
  }, [selectedIndex]);

  return (
    <sakuga-tabs ref={ref} label={label}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </sakuga-tabs>
  );
}

export function SakugaRadio({ label, options, value, onChange }) {
  const ref = useRef(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleChange = () => onChangeRef.current?.(el.value);
    el.addEventListener("change", handleChange);
    return () => el.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (el && el.value !== value) el.value = value;
  }, [value]);

  return (
    <sakuga-radio ref={ref} label={label}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </sakuga-radio>
  );
}

export function SakugaButton({ children, variant, type = "button", disabled = false, onClick, buttonRef }) {
  const innerRef = useRef(null);
  const ref = buttonRef || innerRef;
  const onClickRef = useRef(onClick);
  onClickRef.current = onClick;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleClick = (e) => onClickRef.current?.(e);
    el.addEventListener("click", handleClick);
    return () => el.removeEventListener("click", handleClick);
  }, [ref]);

  return (
    <sakuga-button
      ref={ref}
      type={type}
      variant={variant}
      disabled={disabled ? true : undefined}
    >
      {children}
    </sakuga-button>
  );
}

export function SakugaTooltip({ text, label, children }) {
  return (
    <sakuga-tooltip text={text} label={label}>
      {children}
    </sakuga-tooltip>
  );
}

export function SakugaToast({ toastRef, duration = 3.2 }) {
  return (
    <sakuga-toast
      ref={toastRef}
      duration={String(duration)}
      style={{ position: "fixed", left: "24px", bottom: "24px", zIndex: 1000 }}
    />
  );
}
