$(function() {
console.log('Script aktif');

  $('.tombolTambahData').on('click', function () {
    $('#formModalLabel').html('Tambah Data Mahasiswa');
    $('#submitButton').html('Tambah Data');
    $('.modal-body form').attr('action','http://localhost/phpmvc/public/mahasiswa/tambah');

    $('#nama').val('');
    $('#nim').val('');
    $('#email').val('');
    $('#jurusan').val('');
    $('#id').val('');
  });

  $('.tampilModalUbah').on('click', function () {
    $('#formModalLabel').html('Ubah Data Mahasiswa');
    $('#submitButton').html('Ubah Data');
    $('.modal-body form').attr('action','http://localhost/phpmvc/public/mahasiswa/ubah');

    const id = $(this).data('id');

    $.ajax({
      url: 'http://localhost/phpmvc/public/mahasiswa/getubah',
      data: { id: id },
      method: 'post',
      dataType: 'json',
      success: function(data) {
        $('#nama').val(data.nama);
        $('#nim').val(data.nim);
        $('#email').val(data.email);
        $('#jurusan').val(data.jurusan);
        $('#id').val(data.id);

        // Tampilkan modal setelah data diisi
        const modal = new bootstrap.Modal(document.getElementById('formModal'));
        modal.show();
      }
    });
  });

});
