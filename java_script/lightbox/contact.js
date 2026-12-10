// form vaildation

function vaildation()
{

    if(document.frm.fnm.value=="")
    {
        alert('please Enter Your Name')

        document.fnm.fnm.focus();
        return false;
    }
}