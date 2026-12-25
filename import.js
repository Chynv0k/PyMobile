$('#imp').onchange=async e=>{const f=e.target.files[0];if(f)create(await f.text(),f.name);e.target.value=''};
