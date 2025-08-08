Create a web application that allows users to build simple forms and collect responses. The application should meet the following core requirements:

Form Builder Functionality:

There's no need for authentication.

Create New Forms: Users should be able to initiate the creation of a new form.
Add Questions: Within a form, users must be able to add questions:
To keep it simple, we just need a text type of block now.
Save Forms: Users should be able to save a form. Saving should only be possible if the form contains at least one question.
Generate Shareable URL: Upon successfully saving a form, the application must generate a unique and shareable URL for that specific form.
View All Forms: There should be a dedicated section or page where users can see a list of all the forms they have created.
Form Renderer Functionality:

Access via URL: When someone navigates to a form's shareable URL, they should be presented with the form interface.
One-by-One Questions: The form should display questions to the respondent, one question at a time.
Collect Answers: The application must capture the answers provided by the respondent and store them.
Thank You Screen: After the respondent answers the final question, they should be shown a simple "Thank You" message or screen.



Respondent agent
    Goal: collect info in an agentic way (conversational data)


Creator agent
    Goal: creators to analyze typeform data (how to design/write questions/)