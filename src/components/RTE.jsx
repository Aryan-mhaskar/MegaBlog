import { Editor } from '@tinymce/tinymce-react'
import { Controller } from 'react-hook-form'

const RTE = ({
    name,
    control,
    label,
    defaultValue = ''
}) => {
    const apiKey = import.meta.env.VITE_TINYMCE_API_KEY

    return (
        <div className="w-full">

            {/* Editor Label */}
            {label && (
                <label className="block mb-3 text-sm font-semibold text-gray-700">
                    {label}
                </label>
            )}

            {/* Editor Container */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-100">

                <Controller
                    name={name}
                    control={control}
                    defaultValue={defaultValue}
                    rules={{
                        required: 'Post content is required',
                        validate: (value) =>
                            value?.replace(/<[^>]*>/g, '').trim().length > 0 ||
                            'Please enter post content'
                    }}
                    render={({ field: { onChange, value, ref } }) => (
                        <Editor
                            apiKey={apiKey}
                            value={value || ''}
                            onInit={(evt, editor) => {
                                ref(editor)
                            }}
                            onEditorChange={(content) => {
                                onChange(content)
                            }}
                            init={{
                                height: 500,
                                menubar: true,
                                branding: false,

                                plugins: [
                                    'advlist',
                                    'autolink',
                                    'lists',
                                    'link',
                                    'image',
                                    'charmap',
                                    'preview',
                                    'anchor',
                                    'searchreplace',
                                    'visualblocks',
                                    'code',
                                    'fullscreen',
                                    'insertdatetime',
                                    'media',
                                    'table',
                                    'help',
                                    'wordcount'
                                ],

                                toolbar:
                                    'undo redo | blocks | bold italic underline | forecolor backcolor | alignleft aligncenter alignright alignjustify | bullist numlist | outdent indent | link image media table | removeformat | code fullscreen | help',

                                content_style: `
                                    body {
                                        font-family: Arial, Helvetica, sans-serif;
                                        font-size: 15px;
                                        line-height: 1.7;
                                        padding: 12px;
                                    }
                                `,

                                resize: true
                            }}
                        />
                    )}
                />

            </div>
        </div>
    )
}

export default RTE
