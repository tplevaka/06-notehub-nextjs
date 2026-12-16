import { ErrorMessage, Field, Form, Formik } from "formik";
import * as yup from "yup";
import { noteTags, type NewNote } from "../../types/note";
import css from "./NoteForm.module.css";
interface NoteFormProps {
  onSubmit: (note: NewNote) => Promise<unknown>;
  onCancel: () => void;
}
const schema = yup.object({
  title: yup.string().trim().min(3).max(50).required(),
  content: yup.string().max(500),
  tag: yup.string().oneOf(noteTags).required(),
});
export default function NoteForm({ onSubmit, onCancel }: NoteFormProps) {
  return (
    <Formik<NewNote>
      initialValues={{ title: "", content: "", tag: "Todo" }}
      validationSchema={schema}
      onSubmit={async (values, { setStatus }) => {
        setStatus(undefined);
        try {
          await onSubmit({ ...values, title: values.title.trim() });
        } catch {
          setStatus("Unable to create the note. Please retry.");
        }
      }}
    >
      {({ status, isSubmitting }) => (
        <Form className={css.form}>
          <h2 id="note-form-title">Create note</h2>
          <label htmlFor="title">Title</label>
          <Field id="title" name="title" autoFocus />
          <ErrorMessage name="title" component="span" className={css.error} />
          <label htmlFor="content">Content</label>
          <Field as="textarea" id="content" name="content" rows={5} />
          <ErrorMessage name="content" component="span" className={css.error} />
          <label htmlFor="tag">Note tag</label>
          <Field as="select" id="tag" name="tag">
            {noteTags.map((tag) => (
              <option key={tag}>{tag}</option>
            ))}
          </Field>
          <ErrorMessage name="tag" component="span" className={css.error} />
          {status && (
            <p role="alert" className={css.error}>
              {status}
            </p>
          )}
          <footer className={css.actions}>
            <button type="button" disabled={isSubmitting} onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting}>
              Create note
            </button>
          </footer>
        </Form>
      )}
    </Formik>
  );
}
