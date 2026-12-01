---
title: Experiments with Formatting
---

Mkdocs, VitePress, and other formats have different syntax for some content,
and sometimes render the *same* Markdown differently.
Experiment here.

## Admonitions

### Github Style Admonitions

> [!NOTE]
> This is a note.

> [!TIP]
> This is a tip. (Supported since 14 Nov 2023)

> [!IMPORTANT]
> Crutial information here.

> [!CAUTION]
> Negative potential consequences of an action. (Supported since 14 Nov 2023)

> [!WARNING]
> Critical content.

Source:

```markdown
> [!NOTE]
> This is a note.

> [!TIP]
> This is a tip. (Supported since 14 Nov 2023)

> [!IMPORTANT]
> Crutial information here.

> [!CAUTION]
> Negative potential consequences of an action. (Supported since 14 Nov 2023)

> [!WARNING]
> Critical content.
```

### Mkdocs Style Admonitions

!!! note
    This is a note.

!!! tip
    This is a tip. (Supported since 14 Nov 2023)

!!! IMPORTANT
    Crutial information here.

!!! CAUTION
    Negative potential consequences of an action. (Supported since 14 Nov 2023)

!!! WARNING
    A WARNING that you should not ignore!

!!! note "知らせ"
    A note with custom title


??? Collapsed text block
    Use `??? title` following by a block of text indented 4 spaces.
    This is another line of the block.

???+ Expanded text block
    Use `???+ title` following by a block of text indented 4 spaces.
    This is another line of the block.


### VitePress Style Admonitions

::: note
    This is a note.
:::

::: tip
    This is a tip. (Supported since 14 Nov 2023)
:::

::: IMPORTANT
    Crutial information here.
:::

::: CAUTION
    Negative potential consequences of an action. (Supported since 14 Nov 2023)
:::

::: WARNING
    A WARNING that you should not ignore!
:::

::: tip "知らせ"
    A note with custom title
:::

::: details A collapsed block
A block beginning with `::: details [title]` is collapsed by default.
:::
