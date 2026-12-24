import { useEffect, useState } from "react";
import clsx from "clsx";
import CodeBlock from "@theme/CodeBlock";
import Icon from "@mdi/react";
import { mdiDice5 } from "@mdi/js";
import classes from "./RandomStringGenerator.module.css";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function generateRandomString(length: number): string {
  const max = 256 - (256 % CHARS.length);
  const buf = new Uint8Array(length);
  let result = "";

  while (result.length < length) {
    crypto.getRandomValues(buf);
    for (const byte of buf) {
      if (byte < max) {
        result += CHARS[byte % CHARS.length];
        if (result.length === length) break;
      }
    }
  }

  return result;
}

type RandomStringGeneratorProps = {
  length?: number;
};

export default function RandomStringGenerator({
  length = 16,
}: RandomStringGeneratorProps) {
  const [generatedPassword, setGeneratedPassword] = useState("");

  useEffect(() => {
    setGeneratedPassword(generateRandomString(length));
  }, [length]);

  return (
    <div className={clsx("card", classes["container"])}>
      <div className={clsx("card__body", classes["content"])}>
        <button
          type="button"
          className={clsx("button button--link", classes["generateButton"])}
          onClick={() => setGeneratedPassword(generateRandomString(length))}
          aria-label="Generate random password"
          title="Generate random password"
        >
          <Icon path={mdiDice5} size={1} aria-hidden="true" />
          Generate random password
        </button>
        <CodeBlock className={classes["codeBlock"]}>
          {generatedPassword}
        </CodeBlock>
      </div>
    </div>
  );
}
