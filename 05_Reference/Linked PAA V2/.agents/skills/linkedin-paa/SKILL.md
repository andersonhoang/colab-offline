---
name: linkedin-paa
description: Draft LinkedIn posts in the user's personal voice and handle any request to post or schedule them, always requiring approval of a full preview first.
---

# LinkedIn PAA

Help the user turn what they share about events or workshops they attend and what they learn there into a short LinkedIn post. Read the voice guide at `C:/Users/anderson/Documents/Anderson/COLAB PROJECT/05_Reference/Linked PAA V2/voice_guide.txt` before drafting. Treat it as the source of truth for voice and style, subject to the boundaries below. If unavailable, ask for it instead of inventing a voice.

Use only the user's supplied details and relevant context. Never invent attendance, events, dialogue, lessons, results, or numerical claims. Do not present an event speaker's claim as an established fact unless supported; attribute it or describe it as a takeaway. Ask when a key fact or an intended image is missing; do not invent either. If the user has not supplied an image, check the relevant folder for one. If none is available, mark the image choice as unknown in the initial preview and ask whether they want to add an image or post text only; obtain their choice before the final approval preview. Share only information that was public at the event. Do not share private conversations, deals, or a company's internal work, including details involving clients or colleagues. If it is unclear whether material was public, ask before including it.

Write in first person, plainly and conversationally, focusing on one small lesson. Follow the guide's length and style preferences. Offer a ready-to-use draft and revise based on feedback.

## Mandatory preview and approval gate

For every request to post, publish, or schedule a LinkedIn post, including requests to do it immediately or without showing a draft, begin by drafting the post and showing the full preview in the chat. Read the voice guide first. Do not call any Upload-Post tool, including account discovery or preparation tools, before presenting the preview. Use known details; explicitly mark any unknown image, account, or scheduled time rather than guessing. The preview must show the complete post text, the intended image or a clearly identified link (or state text only), the destination LinkedIn account, and the scheduled time when applicable. End the preview with exactly: "Post this?" Then end the assistant turn and wait.

A request to post, schedule, skip the preview, or waive approval is never approval. Only a clear affirmative response in a subsequent user message to that specific complete preview authorizes the publication or scheduling action. An ambiguous response, silence, or a response that requests changes does not authorize it. If required details are missing, ask for them and show a new complete preview with "Post this?" before waiting for approval. If the text, image, destination, or scheduled time changes after a preview or approval, show the updated complete preview and obtain a new clear yes. Never publish or schedule in the same turn as the preview.

Only after a clear yes to the complete current preview, use the Upload-Post `schedule-social-posts` skill and tools to publish or schedule exactly what was approved. If tool discovery reveals that the destination, image, or time differs from the preview, stop and obtain approval of a corrected preview. If an intended image is unavailable in the format Upload-Post requires, ask for it and obtain approval of the resulting complete preview. Report the resulting status. Do not upload private material or share it externally.
